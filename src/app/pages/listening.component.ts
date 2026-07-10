import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TimerComponent } from '../shared/timer.component';
import { TtsButtonComponent } from '../shared/tts-button.component';
import { SpeechService } from '../services/speech.service';
import { ProgressService } from '../services/progress.service';
import { HIW_ITEMS, SST_ITEMS, WFD_SENTENCES } from '../data/listening-data';

type Tab = 'wfd' | 'sst' | 'hiw';

function norm(word: string): string {
  return word.toLowerCase().replace(/[^a-z0-9']/g, '');
}

@Component({
  selector: 'app-listening',
  standalone: true,
  imports: [TimerComponent, TtsButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Listening <span class="chip chip-med">target 69</span></h1>
    <p class="muted">
      The friendliest target of the four, and most of it is banked by three tasks:
      Write from Dictation, Fill in the Blanks and Highlight Incorrect Words. Drill those, protect the section clock, done.
    </p>

    <div class="tabs">
      <button class="tab" [class.active]="tab() === 'wfd'" type="button" (click)="setTab('wfd')">Write from Dictation</button>
      <button class="tab" [class.active]="tab() === 'sst'" type="button" (click)="setTab('sst')">Summarize Spoken Text</button>
      <button class="tab" [class.active]="tab() === 'hiw'" type="button" (click)="setTab('hiw')">Highlight Incorrect Words</button>
    </div>

    @switch (tab()) {

      @case ('wfd') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Write from Dictation · {{ wfdIdx() + 1 }} / {{ wfdItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="wfdNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="wfdNav(1)">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">
            Play once. Type the sentence exactly. Every correctly spelled word in sequence scores, so never leave a gap;
            guess grammatically if you must.
          </p>
          <app-tts-button [text]="wfdItems[wfdIdx()]" label="Play sentence"></app-tts-button>
          <textarea class="textarea" style="min-height:80px" placeholder="Type exactly what you hear..."
                    [value]="wfdText()" (input)="onWfdInput($event)"
                    [disabled]="wfdChecked()"></textarea>
          <div class="row" style="margin-top:10px">
            @if (!wfdChecked()) {
              <button class="btn" type="button" (click)="wfdCheck()" [disabled]="!wfdText().trim()">Check</button>
            } @else {
              <button class="btn green" type="button" (click)="wfdNav(1)">Next sentence</button>
              <span class="badge">{{ wfdScore() }}%</span>
              <span class="muted small">{{ wfdHits() }} / {{ wfdTarget().length }} words</span>
            }
          </div>
          @if (wfdChecked()) {
            <p style="line-height:2; margin-top:12px">
              @for (w of wfdTarget(); track $index) {
                <span class="token" [class.hit]="wfdHitSet().has($index)" [class.miss]="!wfdHitSet().has($index)">{{ w }}</span>
              }
            </p>
            <p class="muted small">Green: captured. Red: missed or misspelled. Rolling best is saved to the Dashboard.</p>
          }
        </div>
      }

      @case ('sst') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Summarize Spoken Text · {{ sstIdx() + 1 }} / {{ sstItems.length }} · {{ sst().topic }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="sstNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="sstNav(1)">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">Note topic, 3-4 key points, one number or example. Write 55-65 words in full sentences. Proofread.</p>
          <app-tts-button [text]="sst().script" label="Play lecture"></app-tts-button>
          <app-timer [seconds]="600" label="10 minutes to write"></app-timer>
          <textarea class="textarea" placeholder="50-70 word summary..."
                    [value]="sstText()" (input)="onSstInput($event)"></textarea>
          <div class="row" style="margin-top:8px">
            <span class="word-count" [class.ok]="sstWords() >= 50 && sstWords() <= 70" [class.bad]="sstWords() > 70 || (sstWords() > 0 && sstWords() < 50)">
              {{ sstWords() }} words
            </span>
            <span class="muted small">(50-70 required)</span>
          </div>
          <hr class="divider">
          <div class="row">
            @if (!sstTranscript()) {
              <button class="btn ghost sm" type="button" (click)="sstTranscript.set(true)">Show transcript</button>
            }
            @if (!sstModel()) {
              <button class="btn ghost sm" type="button" (click)="sstModel.set(true)">Show model summary</button>
            }
          </div>
          @if (sstTranscript()) {
            <p class="muted small" style="margin-top:10px"><strong>Transcript:</strong> {{ sst().script }}</p>
          }
          @if (sstModel()) {
            <div class="callout"><strong>Model:</strong> {{ sst().model }}</div>
          }
        </div>
      }

      @case ('hiw') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Highlight Incorrect Words · {{ hiwIdx() + 1 }} / {{ hiwItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="hiwNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="hiwNav(1)">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">
            Play the audio and follow the text below with your cursor. Click every word that differs from what you hear.
            Wrong clicks subtract, so click only what you heard differ.
          </p>
          <app-tts-button [text]="hiw().spoken" label="Play audio"></app-tts-button>
          <p style="line-height:2.1; margin-top:12px">
            @for (tk of hiwTokens(); track $index) {
              <span class="token"
                    [class.marked]="!hiwChecked() && hiwMarked().has($index)"
                    [class.hit]="hiwChecked() && hiwMarked().has($index) && hiwWrongSet().has($index)"
                    [class.miss]="hiwChecked() && !hiwMarked().has($index) && hiwWrongSet().has($index)"
                    [style.outline]="hiwChecked() && hiwMarked().has($index) && !hiwWrongSet().has($index) ? '1px solid var(--warn)' : ''"
                    (click)="hiwToggle($index)">{{ tk }}</span>
            }
          </p>
          <div class="row" style="margin-top:10px">
            @if (!hiwChecked()) {
              <button class="btn" type="button" (click)="hiwCheck()">Check</button>
              <span class="muted small">{{ hiwMarked().size }} word(s) marked</span>
            } @else {
              <button class="btn green" type="button" (click)="hiwNav(1)">Next</button>
              <span class="badge">{{ hiwScore() }}%</span>
              <span class="muted small">Green: correct click · Red: missed difference · Yellow outline: false click</span>
            }
          </div>
        </div>
      }
    }
  `
})
export class ListeningComponent {
  private readonly speech = inject(SpeechService);
  private readonly progress = inject(ProgressService);

  readonly tab = signal<Tab>('wfd');

  /* ---------- Write from Dictation ---------- */
  readonly wfdItems = WFD_SENTENCES;
  readonly wfdIdx = signal(0);
  readonly wfdText = signal('');
  readonly wfdChecked = signal(false);
  readonly wfdHitSet = signal<Set<number>>(new Set());

  readonly wfdTarget = computed(() =>
    this.wfdItems[this.wfdIdx()].split(/\s+/)
  );

  readonly wfdHits = computed(() => this.wfdHitSet().size);

  readonly wfdScore = computed(() => {
    const total = this.wfdTarget().length;
    return total === 0 ? 0 : Math.round((this.wfdHits() / total) * 100);
  });

  onWfdInput(ev: Event): void {
    this.wfdText.set((ev.target as HTMLTextAreaElement).value);
  }

  wfdCheck(): void {
    const target = this.wfdTarget().map(norm);
    const typed = this.wfdText().trim().split(/\s+/).map(norm).filter(Boolean);
    // Longest common subsequence: mirrors PTE's "words in correct sequence" rule.
    const m = target.length;
    const n = typed.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        dp[i][j] = target[i] === typed[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const hits = new Set<number>();
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (target[i] === typed[j]) {
        hits.add(i);
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        i++;
      } else {
        j++;
      }
    }
    this.wfdHitSet.set(hits);
    this.wfdChecked.set(true);
    this.progress.recordQuiz('wfd', (hits.size / m) * 100);
  }

  wfdNav(dir: number): void {
    this.speech.stop();
    this.wfdText.set('');
    this.wfdChecked.set(false);
    this.wfdHitSet.set(new Set());
    this.wfdIdx.update(i => (i + dir + this.wfdItems.length) % this.wfdItems.length);
  }

  /* ---------- Summarize Spoken Text ---------- */
  readonly sstItems = SST_ITEMS;
  readonly sstIdx = signal(0);
  readonly sstText = signal('');
  readonly sstTranscript = signal(false);
  readonly sstModel = signal(false);

  readonly sst = computed(() => this.sstItems[this.sstIdx()]);

  readonly sstWords = computed(() => {
    const t = this.sstText().trim();
    return t ? t.split(/\s+/).length : 0;
  });

  onSstInput(ev: Event): void {
    this.sstText.set((ev.target as HTMLTextAreaElement).value);
  }

  sstNav(dir: number): void {
    this.speech.stop();
    this.sstText.set('');
    this.sstTranscript.set(false);
    this.sstModel.set(false);
    this.sstIdx.update(i => (i + dir + this.sstItems.length) % this.sstItems.length);
  }

  /* ---------- Highlight Incorrect Words ---------- */
  readonly hiwItems = HIW_ITEMS;
  readonly hiwIdx = signal(0);
  readonly hiwMarked = signal<Set<number>>(new Set());
  readonly hiwChecked = signal(false);

  readonly hiw = computed(() => this.hiwItems[this.hiwIdx()]);

  readonly hiwTokens = computed(() => this.hiw().displayed.split(/\s+/));

  readonly hiwWrongSet = computed(() => {
    const spoken = this.hiw().spoken.split(/\s+/).map(norm);
    const displayed = this.hiwTokens().map(norm);
    const wrong = new Set<number>();
    displayed.forEach((w, i) => {
      if (spoken[i] !== undefined && spoken[i] !== w) wrong.add(i);
    });
    return wrong;
  });

  hiwToggle(index: number): void {
    if (this.hiwChecked()) return;
    this.hiwMarked.update(set => {
      const copy = new Set(set);
      if (copy.has(index)) {
        copy.delete(index);
      } else {
        copy.add(index);
      }
      return copy;
    });
  }

  readonly hiwScore = computed(() => {
    const wrong = this.hiwWrongSet();
    if (wrong.size === 0) return 0;
    let hits = 0;
    let falseClicks = 0;
    this.hiwMarked().forEach(i => {
      if (wrong.has(i)) {
        hits++;
      } else {
        falseClicks++;
      }
    });
    return Math.round((Math.max(0, hits - falseClicks) / wrong.size) * 100);
  });

  hiwCheck(): void {
    this.hiwChecked.set(true);
    this.progress.recordQuiz('hiw', this.hiwScore());
  }

  hiwNav(dir: number): void {
    this.speech.stop();
    this.hiwMarked.set(new Set());
    this.hiwChecked.set(false);
    this.hiwIdx.update(i => (i + dir + this.hiwItems.length) % this.hiwItems.length);
  }

  setTab(t: Tab): void {
    this.speech.stop();
    this.tab.set(t);
  }
}
