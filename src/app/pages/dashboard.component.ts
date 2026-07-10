import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ProgressService } from '../services/progress.service';
import { DAILY_CORE, WEEKS } from '../data/study-plan';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Dashboard</h1>
    <p class="muted">Target: Superior English for the subclass 189 points test. Superior earns 20 points; Proficient earns 10.</p>

    <div class="card">
      <div class="card-title">Your targets (PTE Academic sat on or after 7 Aug 2025)</div>
      <div class="target-grid">
        <div class="target-cell">
          <div class="score">69</div>
          <div class="label">Listening</div>
        </div>
        <div class="target-cell">
          <div class="score">70</div>
          <div class="label">Reading</div>
        </div>
        <div class="target-cell hard">
          <div class="score">85</div>
          <div class="label">Writing</div>
        </div>
        <div class="target-cell hard">
          <div class="score">88</div>
          <div class="label">Speaking</div>
        </div>
      </div>
      <p class="small muted" style="margin-top:10px">
        All four must be met in a single sitting. The old flat 79 applies only to tests taken on or before 6 Aug 2025.
        Writing and Speaking are the battle; Reading and Listening are the guard duty. Source: Department of Home Affairs, Superior English.
      </p>
    </div>

    <div class="grid2">
      <div class="card">
        <div class="card-title">Test date</div>
        <input type="date" class="input" [value]="progress.testDate() ?? ''" (change)="setDate($event)">
        @if (progress.daysToTest() !== null) {
          <p style="margin-top:10px">
            @if (progress.daysToTest()! > 0) {
              <span class="time-big">{{ progress.daysToTest() }}</span> days to go.
              @if (progress.daysToTest()! > 42) {
                <span class="muted small">Comfortable runway for the 6-week plan.</span>
              } @else if (progress.daysToTest()! >= 28) {
                <span class="muted small">Tight but workable; merge weeks 3 and 4 if needed.</span>
              } @else {
                <span class="muted small">Compress the plan: prioritise weeks 2, 3 and 5.</span>
              }
            } @else if (progress.daysToTest() === 0) {
              <strong>Test day. Trust the preparation.</strong>
            } @else {
              <span class="muted">Date has passed; set your next one.</span>
            }
          </p>
        }
      </div>

      <div class="card">
        <div class="card-title">Today's daily core</div>
        <p class="muted small" style="margin:0 0 8px">The non-negotiables. Done every day, these alone move Speaking and Listening.</p>
        @for (task of dailyCore; track task.id) {
          <label class="check-item" [class.done]="progress.doneToday(task.id)">
            <input type="checkbox" [checked]="progress.doneToday(task.id)" (change)="progress.toggleDaily(task.id)">
            <span class="check-label">{{ task.label }}</span>
          </label>
        }
        <div class="progressbar" style="margin-top:10px">
          <div class="fill" [style.width.%]="dailyPct()"></div>
        </div>
        <p class="small muted" style="margin-top:6px">{{ dailyDone() }} / {{ dailyCore.length }} today · streak {{ progress.streak() }} day{{ progress.streak() === 1 ? '' : 's' }}</p>
      </div>
    </div>

    <h2>Six-week plan (65-78 → Superior)</h2>
    <p class="muted small">Built for your starting band. The plan is asymmetric on purpose: Speaking 88 and Writing 85 get the bulk of the hours.</p>

    @for (week of weeks; track week.id) {
      <details class="acc" [open]="$index === 0">
        <summary>
          {{ week.title }}
          <span class="chip chip-med">{{ weekDone(week.id) }} / {{ week.tasks.length }}</span>
        </summary>
        <div class="acc-body">
          <p class="muted">{{ week.goal }}</p>
          @for (task of week.tasks; track task.id) {
            <label class="check-item" [class.done]="checked(task.id)">
              <input type="checkbox" [checked]="checked(task.id)" (change)="progress.togglePlan(task.id)">
              <span class="check-label">{{ task.label }}</span>
            </label>
          }
        </div>
      </details>
    }

    <h2>Practice scores</h2>
    @if (scoreEntries().length === 0) {
      <p class="muted">No quiz attempts yet. Scores from the Reading and Listening trainers appear here automatically.</p>
    } @else {
      <div class="card">
        <table class="table">
          <thead><tr><th>Exercise</th><th>Best score</th></tr></thead>
          <tbody>
            @for (entry of scoreEntries(); track entry[0]) {
              <tr>
                <td>{{ prettyKey(entry[0]) }}</td>
                <td><span class="badge" [style.color]="entry[1] >= 80 ? 'var(--accent-2)' : entry[1] >= 60 ? 'var(--warn)' : 'var(--danger)'">{{ entry[1] }}%</span></td>
              </tr>
            }
          </tbody>
        </table>
        <p class="small muted" style="margin-top:8px">Aim for consistent 80%+ before test week. Anything below 60% marks a drill priority.</p>
      </div>
    }
  `
})
export class DashboardComponent {
  readonly progress = inject(ProgressService);
  readonly weeks = WEEKS;
  readonly dailyCore = DAILY_CORE;

  readonly dailyDone = computed(() => {
    // Read the log signal so the count stays reactive.
    this.progress.dailyLog();
    return this.dailyCore.filter(t => this.progress.doneToday(t.id)).length;
  });

  readonly dailyPct = computed(() =>
    this.dailyCore.length === 0 ? 0 : (this.dailyDone() / this.dailyCore.length) * 100
  );

  readonly scoreEntries = computed<[string, number][]>(() =>
    Object.entries(this.progress.quizBest()).sort((a, b) => a[0].localeCompare(b[0]))
  );

  setDate(ev: Event): void {
    const v = (ev.target as HTMLInputElement).value;
    this.progress.setTestDate(v || null);
  }

  checked(id: string): boolean {
    this.progress.planChecks();
    return this.progress.isChecked(id);
  }

  weekDone(weekId: string): number {
    this.progress.planChecks();
    const week = this.weeks.find(w => w.id === weekId);
    if (!week) return 0;
    return this.progress.planCount(week.tasks.map(t => t.id));
  }

  prettyKey(key: string): string {
    const map: Record<string, string> = {
      wfd: 'Write from Dictation (best)',
      rwfib: 'Reading & Writing: Fill in the Blanks',
      dfib: 'Reading: Fill in the Blanks (word bank)',
      ro: 'Re-order Paragraphs',
      mcq: 'Multiple Choice',
      hiw: 'Highlight Incorrect Words'
    };
    const [prefix, suffix] = key.split(':');
    const base = map[prefix] ?? prefix;
    return suffix ? `${base} · ${suffix}` : base;
  }
}
