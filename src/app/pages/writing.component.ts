import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { TimerComponent } from '../shared/timer.component';
import { ESSAY_PROMPTS, GRAMMAR_RANGE_TOOLKIT, SWT_ITEMS } from '../data/writing-data';

type Tab = 'swt' | 'essay' | 'toolkit';

@Component({
  selector: 'app-writing',
  standalone: true,
  imports: [TimerComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Writing <span class="chip chip-crit">target 85</span></h1>
    <p class="muted">
      An 85 is a discipline score: clean grammar, disciplined structure, flawless spelling, and word counts respected.
      Remember that Write from Dictation and Fill in the Blanks (in the other tabs) also feed Writing.
    </p>

    <div class="tabs">
      <button class="tab" [class.active]="tab() === 'swt'" type="button" (click)="tab.set('swt')">Summarize Written Text</button>
      <button class="tab" [class.active]="tab() === 'essay'" type="button" (click)="tab.set('essay')">Write Essay</button>
      <button class="tab" [class.active]="tab() === 'toolkit'" type="button" (click)="tab.set('toolkit')">Grammar Toolkit</button>
    </div>

    @switch (tab()) {

      @case ('swt') {
        <div class="card">
          <div class="spread">
            <div class="card-title">{{ swt().title }} · {{ swtIdx() + 1 }} / {{ swtItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="swtNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="swtNav(1)">Next</button>
            </div>
          </div>
          <app-timer [seconds]="600" label="10 minutes, as in the test"></app-timer>
          <p style="margin-top:12px">{{ swt().passage }}</p>
          <hr class="divider">
          <textarea class="textarea" placeholder="One single sentence, 5-75 words..."
                    [value]="swtText()" (input)="onSwtInput($event)"></textarea>
          <div class="row" style="margin-top:8px">
            <span class="word-count" [class.ok]="swtWords() >= 5 && swtWords() <= 75" [class.bad]="swtWords() > 75 || (swtWords() > 0 && swtWords() < 5)">
              {{ swtWords() }} words
            </span>
            <span class="muted small">(5-75 allowed, 25-40 ideal)</span>
            @if (swtSentences() > 1) {
              <span class="chip chip-crit">Looks like {{ swtSentences() }} sentences. It must be ONE.</span>
            } @else if (swtWords() > 0) {
              <span class="chip chip-skill">Single sentence ✓</span>
            }
          </div>
          <hr class="divider">
          @if (swtModel()) {
            <div class="callout"><strong>Model summary:</strong> {{ swt().model }}</div>
          } @else {
            <button class="btn ghost sm" type="button" (click)="swtModel.set(true)">Show model summary</button>
          }
        </div>
      }

      @case ('essay') {
        <div class="card">
          <div class="spread">
            <div class="card-title">{{ essay().theme }} · {{ essayIdx() + 1 }} / {{ essayItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="essayNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="essayNav(1)">Next</button>
            </div>
          </div>
          <p style="font-size:1.05rem"><strong>{{ essay().prompt }}</strong></p>
          <app-timer [seconds]="1200" label="20 minutes, as in the test"></app-timer>

          <details class="acc" style="margin-top:12px">
            <summary>Angles to consider (open only if stuck)</summary>
            <div class="acc-body">
              <ul>
                @for (angle of essay().angles; track $index) {
                  <li>{{ angle }}</li>
                }
              </ul>
            </div>
          </details>

          <textarea class="textarea" style="min-height:260px" placeholder="200-300 words. Plan for 3 minutes before typing..."
                    [value]="essayText()" (input)="onEssayInput($event)"></textarea>
          <div class="row" style="margin-top:8px">
            <span class="word-count" [class.ok]="essayWords() >= 200 && essayWords() <= 300" [class.bad]="essayWords() > 300">
              {{ essayWords() }} words
            </span>
            <span class="muted small">(200-300 required, 240-280 ideal)</span>
            @if (essayWords() > 300) {
              <span class="chip chip-crit">Over limit: cut ruthlessly</span>
            }
            @if (essayWords() > 0 && essayWords() < 200) {
              <span class="chip chip-high">Under 200: develop the body paragraphs</span>
            }
          </div>

          <div class="callout" style="margin-top:12px">
            <strong>Proofread pass (last 3 minutes):</strong> subject-verb agreement · articles (a/an/the) ·
            consistent tense · consistent spelling system · every sentence ends properly · thesis answered the exact question.
          </div>

          @if (essay().model) {
            @if (essayModel()) {
              <div class="callout" style="white-space:pre-line"><strong>Model essay:</strong>
{{ essay().model }}</div>
            } @else {
              <button class="btn ghost sm" type="button" (click)="essayModel.set(true)">Show model essay</button>
            }
          }
        </div>
      }

      @case ('toolkit') {
        <div class="card">
          <div class="card-title">Grammar range on demand</div>
          <p class="muted small">An 85 needs demonstrated range. Plant one of each deliberately in every essay.</p>
          <table class="table">
            <thead><tr><th>Structure</th><th>Ready example</th></tr></thead>
            <tbody>
              @for (row of toolkit; track row.label) {
                <tr><td><strong>{{ row.label }}</strong></td><td>{{ row.example }}</td></tr>
              }
            </tbody>
          </table>
        </div>

        <div class="card">
          <div class="card-title">Non-negotiable writing rules for 85</div>
          <ul>
            <li>One spelling system per response. Australian and American are both accepted; mixing them within a response is marked down.</li>
            <li>Summarize Written Text is ONE sentence: one capital, one full stop, no comma splices.</li>
            <li>Essay stays inside 200-300 words; the sweet spot is 240-280.</li>
            <li>Never use a word you cannot spell under pressure; the simpler synonym spelled correctly wins.</li>
            <li>Summarize Spoken Text stays inside 50-70 words; aim 55-65.</li>
            <li>Every writing task keeps 2-3 minutes for proofreading. This is where 79 becomes 85.</li>
          </ul>
        </div>
      }
    }
  `
})
export class WritingComponent {
  readonly tab = signal<Tab>('swt');

  readonly swtItems = SWT_ITEMS;
  readonly essayItems = ESSAY_PROMPTS;
  readonly toolkit = GRAMMAR_RANGE_TOOLKIT;

  readonly swtIdx = signal(0);
  readonly essayIdx = signal(0);
  readonly swtText = signal('');
  readonly essayText = signal('');
  readonly swtModel = signal(false);
  readonly essayModel = signal(false);

  readonly swt = computed(() => this.swtItems[this.swtIdx()]);
  readonly essay = computed(() => this.essayItems[this.essayIdx()]);

  readonly swtWords = computed(() => this.countWords(this.swtText()));
  readonly essayWords = computed(() => this.countWords(this.essayText()));

  readonly swtSentences = computed(() => {
    const t = this.swtText().trim();
    if (!t) return 0;
    return t.split(/[.!?]+/).map(s => s.trim()).filter(Boolean).length;
  });

  onSwtInput(ev: Event): void {
    this.swtText.set((ev.target as HTMLTextAreaElement).value);
  }

  onEssayInput(ev: Event): void {
    this.essayText.set((ev.target as HTMLTextAreaElement).value);
  }

  swtNav(dir: number): void {
    this.swtModel.set(false);
    this.swtText.set('');
    this.swtIdx.update(i => (i + dir + this.swtItems.length) % this.swtItems.length);
  }

  essayNav(dir: number): void {
    this.essayModel.set(false);
    this.essayText.set('');
    this.essayIdx.update(i => (i + dir + this.essayItems.length) % this.essayItems.length);
  }

  private countWords(text: string): number {
    return text.trim() ? text.trim().split(/\s+/).length : 0;
  }
}
