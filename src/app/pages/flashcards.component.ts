import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ProgressService } from '../services/progress.service';
import { TtsButtonComponent } from '../shared/tts-button.component';
import { DECKS } from '../data/flashcards';
import { Flashcard } from '../data/types';

@Component({
  selector: 'app-flashcards',
  standalone: true,
  imports: [TtsButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Flashcards</h1>
    <p class="muted">
      Six decks, each mapped to specific question types. Click a card to flip it.
      "Got it" removes a card from rotation once you enable "unknown only"; your progress is saved locally.
    </p>

    <div class="tabs">
      @for (deck of decks; track deck.id) {
        <button class="tab" [class.active]="deckId() === deck.id" type="button" (click)="selectDeck(deck.id)">
          {{ deck.name }} <span class="muted small">{{ knownCount(deck.id) }}/{{ deck.cards.length }}</span>
        </button>
      }
    </div>

    <div class="card">
      <p class="muted small" style="margin-top:0">{{ deck().description }}</p>

      <div class="row" style="margin-bottom:8px">
        <label class="check-item" style="padding:2px 6px">
          <input type="checkbox" [checked]="onlyUnknown()" (change)="toggleUnknown()">
          <span class="check-label small">Unknown cards only</span>
        </label>
        <button class="btn ghost sm" type="button" (click)="shuffle()">Shuffle</button>
        <button class="btn ghost sm" type="button" (click)="resetDeck()">Reset deck progress</button>
      </div>

      <div class="progressbar">
        <div class="fill" [style.width.%]="deck().cards.length === 0 ? 0 : (knownCount(deckId()) / deck().cards.length) * 100"></div>
      </div>
      <p class="small muted" style="margin:6px 0 0">{{ knownCount(deckId()) }} of {{ deck().cards.length }} mastered</p>

      @if (card(); as c) {
        <div class="flash-scene">
          <div class="flash-card" [class.flipped]="flipped()" (click)="flipped.set(!flipped())">
            <div class="flash-face">
              <div>{{ c.front }}</div>
              <span class="flash-hint">card {{ pos() + 1 }} / {{ order().length }} · click to flip</span>
            </div>
            <div class="flash-face back">
              <div>{{ c.back }}</div>
              <span class="flash-hint">click to flip back</span>
            </div>
          </div>
        </div>

        @if (c.tts) {
          <app-tts-button [text]="c.tts" label="Play word"></app-tts-button>
        }

        <div class="row" style="margin-top:12px">
          <button class="btn ghost sm" type="button" (click)="prev()">Previous</button>
          <button class="btn green" type="button" (click)="know()">Got it</button>
          <button class="btn danger sm" type="button" (click)="again()">Again</button>
          <button class="btn ghost sm" type="button" (click)="next()">Next</button>
        </div>
      } @else {
        <div class="callout" style="margin-top:14px">
          Deck complete. Every card is marked as known. Untick "unknown only" to review the full deck,
          or reset the deck progress and run it again.
        </div>
      }
    </div>
  `
})
export class FlashcardsComponent {
  readonly progress = inject(ProgressService);
  readonly decks = DECKS;

  readonly deckId = signal(DECKS[0].id);
  readonly pos = signal(0);
  readonly flipped = signal(false);
  readonly onlyUnknown = signal(false);
  /** Optional shuffled view of card indices; null = natural order. */
  readonly shuffled = signal<number[] | null>(null);

  readonly deck = computed(() => this.decks.find(d => d.id === this.deckId()) ?? this.decks[0]);

  readonly order = computed<number[]>(() => {
    const deck = this.deck();
    const known = new Set(this.progress.knownCards()[deck.id] ?? []);
    let indices = this.shuffled() ?? deck.cards.map((_, i) => i);
    if (this.onlyUnknown()) {
      indices = indices.filter(i => !known.has(i));
    }
    return indices;
  });

  readonly card = computed<Flashcard | null>(() => {
    const order = this.order();
    if (order.length === 0) return null;
    const safePos = Math.min(this.pos(), order.length - 1);
    return this.deck().cards[order[safePos]];
  });

  knownCount(deckId: string): number {
    return (this.progress.knownCards()[deckId] ?? []).length;
  }

  private currentCardIndex(): number | null {
    const order = this.order();
    if (order.length === 0) return null;
    return order[Math.min(this.pos(), order.length - 1)];
  }

  selectDeck(id: string): void {
    this.deckId.set(id);
    this.pos.set(0);
    this.flipped.set(false);
    this.shuffled.set(null);
  }

  toggleUnknown(): void {
    this.onlyUnknown.update(v => !v);
    this.pos.set(0);
    this.flipped.set(false);
  }

  shuffle(): void {
    const n = this.deck().cards.length;
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    this.shuffled.set(arr);
    this.pos.set(0);
    this.flipped.set(false);
  }

  resetDeck(): void {
    this.progress.resetDeck(this.deckId());
    this.pos.set(0);
    this.flipped.set(false);
  }

  know(): void {
    const idx = this.currentCardIndex();
    if (idx === null) return;
    this.progress.markKnown(this.deckId(), idx, true);
    // When filtering to unknown, the card disappears; keep position stable.
    if (!this.onlyUnknown()) {
      this.advance(1);
    } else {
      this.flipped.set(false);
      this.pos.update(p => (this.order().length === 0 ? 0 : Math.min(p, this.order().length - 1)));
    }
  }

  again(): void {
    const idx = this.currentCardIndex();
    if (idx === null) return;
    this.progress.markKnown(this.deckId(), idx, false);
    this.advance(1);
  }

  next(): void {
    this.advance(1);
  }

  prev(): void {
    this.advance(-1);
  }

  private advance(dir: number): void {
    const len = this.order().length;
    if (len === 0) return;
    this.flipped.set(false);
    this.pos.update(p => (p + dir + len) % len);
  }
}
