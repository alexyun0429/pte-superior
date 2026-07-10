import { Injectable, computed, effect, signal } from '@angular/core';

interface ProgressState {
  testDate: string | null;
  /** Checked items in the weekly study plan, keyed by task id. */
  planChecks: Record<string, boolean>;
  /** ISO date -> ids of daily-core tasks completed that day. */
  dailyLog: Record<string, string[]>;
  /** Best score per quiz key, stored as percentage 0-100. */
  quizBest: Record<string, number>;
  /** Flashcard indices marked as known, per deck id. */
  knownCards: Record<string, number[]>;
}

const STORAGE_KEY = 'pte-superior-v1';

const EMPTY_STATE: ProgressState = {
  testDate: null,
  planChecks: {},
  dailyLog: {},
  quizBest: {},
  knownCards: {}
};

function todayIso(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly state = signal<ProgressState>(this.load());

  constructor() {
    // Persist every state change. localStorage is fine here because the app
    // runs locally in the user's own browser.
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state()));
      } catch {
        /* storage unavailable: keep working in memory */
      }
    });
  }

  private load(): ProgressState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...EMPTY_STATE, ...(JSON.parse(raw) as ProgressState) };
      }
    } catch {
      /* corrupted or unavailable storage: start clean */
    }
    return { ...EMPTY_STATE };
  }

  // ---------- test date ----------
  readonly testDate = computed(() => this.state().testDate);

  setTestDate(date: string | null): void {
    this.state.update(s => ({ ...s, testDate: date }));
  }

  readonly daysToTest = computed<number | null>(() => {
    const d = this.state().testDate;
    if (!d) return null;
    const diff = new Date(d + 'T00:00:00').getTime() - new Date(todayIso() + 'T00:00:00').getTime();
    return Math.round(diff / 86_400_000);
  });

  // ---------- study plan checklist ----------
  isChecked(id: string): boolean {
    return !!this.state().planChecks[id];
  }

  togglePlan(id: string): void {
    this.state.update(s => ({
      ...s,
      planChecks: { ...s.planChecks, [id]: !s.planChecks[id] }
    }));
  }

  planCount(ids: string[]): number {
    const checks = this.state().planChecks;
    return ids.reduce((n, id) => n + (checks[id] ? 1 : 0), 0);
  }

  /** Reactive read used by templates so OnPush components refresh. */
  readonly planChecks = computed(() => this.state().planChecks);

  // ---------- daily core log ----------
  readonly dailyLog = computed(() => this.state().dailyLog);

  toggleDaily(taskId: string): void {
    const today = todayIso();
    this.state.update(s => {
      const done = new Set(s.dailyLog[today] ?? []);
      if (done.has(taskId)) {
        done.delete(taskId);
      } else {
        done.add(taskId);
      }
      return { ...s, dailyLog: { ...s.dailyLog, [today]: [...done] } };
    });
  }

  doneToday(taskId: string): boolean {
    return (this.state().dailyLog[todayIso()] ?? []).includes(taskId);
  }

  readonly streak = computed<number>(() => {
    const log = this.state().dailyLog;
    let streak = 0;
    const cursor = new Date();
    // Today only counts once something is logged; otherwise start yesterday.
    const today = todayIso();
    if (!(log[today]?.length)) {
      cursor.setDate(cursor.getDate() - 1);
    }
    for (;;) {
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const day = String(cursor.getDate()).padStart(2, '0');
      const key = `${cursor.getFullYear()}-${m}-${day}`;
      if (log[key]?.length) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  });

  // ---------- quiz scores ----------
  readonly quizBest = computed(() => this.state().quizBest);

  recordQuiz(key: string, pct: number): void {
    this.state.update(s => {
      const prev = s.quizBest[key] ?? 0;
      return { ...s, quizBest: { ...s.quizBest, [key]: Math.max(prev, Math.round(pct)) } };
    });
  }

  bestFor(key: string): number | null {
    return this.state().quizBest[key] ?? null;
  }

  // ---------- flashcards ----------
  knownInDeck(deckId: string): number[] {
    return this.state().knownCards[deckId] ?? [];
  }

  readonly knownCards = computed(() => this.state().knownCards);

  markKnown(deckId: string, cardIndex: number, known: boolean): void {
    this.state.update(s => {
      const set = new Set(s.knownCards[deckId] ?? []);
      if (known) {
        set.add(cardIndex);
      } else {
        set.delete(cardIndex);
      }
      return { ...s, knownCards: { ...s.knownCards, [deckId]: [...set] } };
    });
  }

  resetDeck(deckId: string): void {
    this.state.update(s => ({ ...s, knownCards: { ...s.knownCards, [deckId]: [] } }));
  }

  // ---------- global ----------
  resetAll(): void {
    this.state.set({ ...EMPTY_STATE });
  }
}
