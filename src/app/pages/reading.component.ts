import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ProgressService } from '../services/progress.service';
import {
  DRAG_FIB_EXERCISES, MCQ_EXERCISES, REORDER_EXERCISES, RW_FIB_EXERCISES
} from '../data/reading-data';

type Tab = 'rwfib' | 'dfib' | 'ro' | 'mcq';

/** Deterministic seeded shuffle so an exercise always scrambles the same way. */
function seededShuffle(length: number, seedText: string): number[] {
  let seed = 0;
  for (const ch of seedText) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Never present the already-correct order.
  if (arr.every((v, i) => v === i) && length > 1) {
    arr.push(arr.shift()!);
  }
  return arr;
}

@Component({
  selector: 'app-reading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Reading <span class="chip chip-med">target 70</span></h1>
    <p class="muted">
      R70 is won on the two Fill-in-the-Blanks tasks and Re-order Paragraphs, and on time discipline:
      roughly 2 minutes per item, MCQs never allowed to overrun. Scores here save to your Dashboard.
    </p>

    <div class="tabs">
      <button class="tab" [class.active]="tab() === 'rwfib'" type="button" (click)="tab.set('rwfib')">R&W Fill in Blanks</button>
      <button class="tab" [class.active]="tab() === 'dfib'" type="button" (click)="tab.set('dfib')">Word Bank Blanks</button>
      <button class="tab" [class.active]="tab() === 'ro'" type="button" (click)="tab.set('ro')">Re-order Paragraphs</button>
      <button class="tab" [class.active]="tab() === 'mcq'" type="button" (click)="tab.set('mcq')">Multiple Choice</button>
    </div>

    @switch (tab()) {

      @case ('rwfib') {
        <div class="card">
          <div class="spread">
            <div class="card-title">{{ rw().title }} · {{ rwIdx() + 1 }} / {{ rwItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="rwNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="rwNav(1)">Next</button>
            </div>
          </div>
          <p class="muted small">Word class first, then collocation. Read past the blank before choosing.</p>
          <p style="line-height:2.4; font-size:1.02rem">
            @for (part of rw().textParts; track $index; let bi = $index) {
              <span>{{ part }}</span>
              @if (bi < rw().blanks.length) {
                <select class="blank-select"
                        [class.correct]="rwChecked() && rwSel()[bi] === rw().blanks[bi].answer"
                        [class.wrong]="rwChecked() && rwSel()[bi] !== null && rwSel()[bi] !== rw().blanks[bi].answer"
                        [disabled]="rwChecked()"
                        (change)="rwPick(bi, $event)">
                  <option value="" [selected]="rwSel()[bi] === null" disabled>choose...</option>
                  @for (opt of rw().blanks[bi].options; track opt; let oi = $index) {
                    <option [value]="oi" [selected]="rwSel()[bi] === oi">{{ opt }}</option>
                  }
                </select>
              }
            }
          </p>
          <div class="row">
            @if (!rwChecked()) {
              <button class="btn" type="button" (click)="rwCheck()">Check</button>
            } @else {
              <span class="badge">{{ rwScore() }}%</span>
              <button class="btn green" type="button" (click)="rwNav(1)">Next exercise</button>
            }
          </div>
          @if (rwChecked()) {
            <p class="muted small" style="margin-top:8px">
              Correct answers:
              @for (blank of rw().blanks; track $index) {
                <strong>{{ blank.options[blank.answer] }}</strong>@if ($index < rw().blanks.length - 1) {<span>, </span>}
              }
            </p>
          }
        </div>
      }

      @case ('dfib') {
        <div class="card">
          <div class="spread">
            <div class="card-title">{{ df().title }} · {{ dfIdx() + 1 }} / {{ dfItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="dfNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="dfNav(1)">Next</button>
            </div>
          </div>
          <p class="muted small">Click a word in the bank, then click a blank to place it. Click a filled blank to clear it. Two words are distractors.</p>
          <div style="margin: 10px 0">
            @for (word of dfBank(); track word) {
              <button class="bank-word" type="button"
                      [class.used]="dfUsed().has(word)"
                      [class.selected]="dfSelected() === word"
                      (click)="dfPickWord(word)">{{ word }}</button>
            }
          </div>
          <p style="line-height:2.4; font-size:1.02rem">
            @for (part of df().textParts; track $index; let bi = $index) {
              <span>{{ part }}</span>
              @if (bi < df().answers.length) {
                <span class="blank-slot"
                      [class.filled]="dfSlots()[bi] !== null"
                      [class.correct]="dfChecked() && dfSlots()[bi] === df().answers[bi]"
                      [class.wrong]="dfChecked() && dfSlots()[bi] !== df().answers[bi]"
                      (click)="dfClickSlot(bi)">{{ dfSlots()[bi] ?? '________' }}</span>
              }
            }
          </p>
          <div class="row">
            @if (!dfChecked()) {
              <button class="btn" type="button" (click)="dfCheck()" [disabled]="!dfAllFilled()">Check</button>
            } @else {
              <span class="badge">{{ dfScore() }}%</span>
              <button class="btn green" type="button" (click)="dfNav(1)">Next exercise</button>
            }
          </div>
          @if (dfChecked()) {
            <p class="muted small" style="margin-top:8px">
              Correct: <strong>{{ df().answers.join(', ') }}</strong> · Distractors: {{ df().distractors.join(', ') }}
            </p>
          }
        </div>
      }

      @case ('ro') {
        <div class="card">
          <div class="spread">
            <div class="card-title">{{ ro().title }} · {{ roIdx() + 1 }} / {{ roItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="roNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="roNav(1)">Next</button>
            </div>
          </div>
          <p class="muted small">
            Find the stand-alone topic sentence first, then chain pronouns, articles and time markers.
            Scoring counts correct adjacent pairs, exactly like the test.
          </p>
          @for (sentenceIdx of roOrder(); track sentenceIdx; let pos = $index) {
            <div class="reorder-item"
                 [class.correct]="roChecked() && pos > 0 && roOrder()[pos - 1] + 1 === sentenceIdx"
                 [class.wrong]="roChecked() && pos > 0 && roOrder()[pos - 1] + 1 !== sentenceIdx">
              <span class="num">{{ pos + 1 }}</span>
              <span>{{ ro().sentences[sentenceIdx] }}</span>
              <span class="reorder-controls">
                <button class="btn ghost sm" type="button" [disabled]="pos === 0 || roChecked()" (click)="roMove(pos, -1)">▲</button>
                <button class="btn ghost sm" type="button" [disabled]="pos === roOrder().length - 1 || roChecked()" (click)="roMove(pos, 1)">▼</button>
              </span>
            </div>
          }
          <div class="row" style="margin-top:10px">
            @if (!roChecked()) {
              <button class="btn" type="button" (click)="roCheck()">Check</button>
            } @else {
              <span class="badge">{{ roScore() }}%</span>
              <span class="muted small">{{ roPairs() }} / {{ roOrder().length - 1 }} adjacent pairs correct</span>
              <button class="btn ghost sm" type="button" (click)="roReveal()">Show correct order</button>
              <button class="btn green" type="button" (click)="roNav(1)">Next</button>
            }
          </div>
        </div>
      }

      @case ('mcq') {
        <div class="card">
          <div class="spread">
            <div class="card-title">
              {{ mcq().multi ? 'Multiple answers' : 'Single answer' }} · {{ mcqIdx() + 1 }} / {{ mcqItems.length }}
              @if (mcq().multi) {
                <span class="chip chip-high">negative marking</span>
              }
            </div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="mcqNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="mcqNav(1)">Next</button>
            </div>
          </div>
          <p style="margin-top:10px">{{ mcq().passage }}</p>
          <p><strong>{{ mcq().question }}</strong></p>
          @for (opt of mcq().options; track $index) {
            <button class="opt" type="button"
                    [class.selected]="!mcqChecked() && mcqSel().has($index)"
                    [class.correct]="mcqChecked() && mcq().answers.includes($index)"
                    [class.wrong]="mcqChecked() && mcqSel().has($index) && !mcq().answers.includes($index)"
                    (click)="mcqToggle($index)">{{ opt }}</button>
          }
          <div class="row" style="margin-top:10px">
            @if (!mcqChecked()) {
              <button class="btn" type="button" (click)="mcqCheck()" [disabled]="mcqSel().size === 0">Check</button>
            } @else {
              <span class="badge">{{ mcqScore() }}%</span>
              <button class="btn green" type="button" (click)="mcqNav(1)">Next</button>
            }
          </div>
          @if (mcqChecked()) {
            <div class="callout" style="margin-top:10px">{{ mcq().explanation }}</div>
          }
        </div>
      }
    }
  `
})
export class ReadingComponent {
  private readonly progress = inject(ProgressService);

  readonly tab = signal<Tab>('rwfib');

  /* ---------- R&W Fill in the Blanks ---------- */
  readonly rwItems = RW_FIB_EXERCISES;
  readonly rwIdx = signal(0);
  readonly rwSel = signal<(number | null)[]>(new Array(RW_FIB_EXERCISES[0].blanks.length).fill(null));
  readonly rwChecked = signal(false);

  readonly rw = computed(() => this.rwItems[this.rwIdx()]);

  readonly rwScore = computed(() => {
    const ex = this.rw();
    const sel = this.rwSel();
    const correct = ex.blanks.filter((b, i) => sel[i] === b.answer).length;
    return Math.round((correct / ex.blanks.length) * 100);
  });

  rwPick(blankIndex: number, ev: Event): void {
    const value = Number((ev.target as HTMLSelectElement).value);
    this.rwSel.update(sel => {
      const copy = [...sel];
      copy[blankIndex] = Number.isNaN(value) ? null : value;
      return copy;
    });
  }

  rwCheck(): void {
    this.rwChecked.set(true);
    this.progress.recordQuiz('rwfib:' + this.rw().title, this.rwScore());
  }

  rwNav(dir: number): void {
    this.rwIdx.update(i => (i + dir + this.rwItems.length) % this.rwItems.length);
    this.rwSel.set(new Array(this.rw().blanks.length).fill(null));
    this.rwChecked.set(false);
  }

  /* ---------- Word-bank blanks ---------- */
  readonly dfItems = DRAG_FIB_EXERCISES;
  readonly dfIdx = signal(0);
  readonly dfSlots = signal<(string | null)[]>(new Array(DRAG_FIB_EXERCISES[0].answers.length).fill(null));
  readonly dfSelected = signal<string | null>(null);
  readonly dfChecked = signal(false);

  readonly df = computed(() => this.dfItems[this.dfIdx()]);

  readonly dfBank = computed(() => {
    const ex = this.df();
    const words = [...ex.answers, ...ex.distractors];
    return seededShuffle(words.length, ex.id).map(i => words[i]);
  });

  readonly dfUsed = computed(() => new Set(this.dfSlots().filter((w): w is string => w !== null)));

  readonly dfAllFilled = computed(() => this.dfSlots().every(s => s !== null));

  readonly dfScore = computed(() => {
    const ex = this.df();
    const slots = this.dfSlots();
    const correct = ex.answers.filter((a, i) => slots[i] === a).length;
    return Math.round((correct / ex.answers.length) * 100);
  });

  dfPickWord(word: string): void {
    if (this.dfChecked() || this.dfUsed().has(word)) return;
    this.dfSelected.update(sel => (sel === word ? null : word));
  }

  dfClickSlot(slotIndex: number): void {
    if (this.dfChecked()) return;
    const selected = this.dfSelected();
    this.dfSlots.update(slots => {
      const copy = [...slots];
      if (selected && copy[slotIndex] === null) {
        copy[slotIndex] = selected;
      } else if (copy[slotIndex] !== null) {
        copy[slotIndex] = selected ?? null;
      }
      return copy;
    });
    this.dfSelected.set(null);
  }

  dfCheck(): void {
    this.dfChecked.set(true);
    this.progress.recordQuiz('dfib:' + this.df().title, this.dfScore());
  }

  dfNav(dir: number): void {
    this.dfIdx.update(i => (i + dir + this.dfItems.length) % this.dfItems.length);
    this.dfSlots.set(new Array(this.df().answers.length).fill(null));
    this.dfSelected.set(null);
    this.dfChecked.set(false);
  }

  /* ---------- Re-order Paragraphs ---------- */
  readonly roItems = REORDER_EXERCISES;
  readonly roIdx = signal(0);
  readonly roOrder = signal<number[]>(seededShuffle(REORDER_EXERCISES[0].sentences.length, REORDER_EXERCISES[0].id));
  readonly roChecked = signal(false);

  readonly ro = computed(() => this.roItems[this.roIdx()]);

  readonly roPairs = computed(() => {
    const order = this.roOrder();
    let pairs = 0;
    for (let p = 0; p < order.length - 1; p++) {
      if (order[p + 1] === order[p] + 1) pairs++;
    }
    return pairs;
  });

  readonly roScore = computed(() => {
    const total = this.roOrder().length - 1;
    return total <= 0 ? 0 : Math.round((this.roPairs() / total) * 100);
  });

  roMove(pos: number, dir: number): void {
    this.roOrder.update(order => {
      const copy = [...order];
      const target = pos + dir;
      if (target < 0 || target >= copy.length) return copy;
      [copy[pos], copy[target]] = [copy[target], copy[pos]];
      return copy;
    });
  }

  roCheck(): void {
    this.roChecked.set(true);
    this.progress.recordQuiz('ro:' + this.ro().title, this.roScore());
  }

  roReveal(): void {
    this.roOrder.set(this.ro().sentences.map((_, i) => i));
  }

  roNav(dir: number): void {
    this.roIdx.update(i => (i + dir + this.roItems.length) % this.roItems.length);
    this.roOrder.set(seededShuffle(this.ro().sentences.length, this.ro().id));
    this.roChecked.set(false);
  }

  /* ---------- Multiple choice ---------- */
  readonly mcqItems = MCQ_EXERCISES;
  readonly mcqIdx = signal(0);
  readonly mcqSel = signal<Set<number>>(new Set());
  readonly mcqChecked = signal(false);

  readonly mcq = computed(() => this.mcqItems[this.mcqIdx()]);

  readonly mcqScore = computed(() => {
    const ex = this.mcq();
    if (!ex.multi) {
      return this.mcqSel().has(ex.answers[0]) ? 100 : 0;
    }
    let right = 0;
    let wrong = 0;
    this.mcqSel().forEach(i => {
      if (ex.answers.includes(i)) {
        right++;
      } else {
        wrong++;
      }
    });
    return Math.round((Math.max(0, right - wrong) / ex.answers.length) * 100);
  });

  mcqToggle(index: number): void {
    if (this.mcqChecked()) return;
    const ex = this.mcq();
    this.mcqSel.update(set => {
      const copy = new Set(set);
      if (!ex.multi) {
        copy.clear();
        copy.add(index);
      } else if (copy.has(index)) {
        copy.delete(index);
      } else {
        copy.add(index);
      }
      return copy;
    });
  }

  mcqCheck(): void {
    this.mcqChecked.set(true);
    this.progress.recordQuiz('mcq:' + this.mcq().id, this.mcqScore());
  }

  mcqNav(dir: number): void {
    this.mcqIdx.update(i => (i + dir + this.mcqItems.length) % this.mcqItems.length);
    this.mcqSel.set(new Set());
    this.mcqChecked.set(false);
  }
}
