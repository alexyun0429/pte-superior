import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { QUESTION_TYPES } from '../data/question-types';
import { Priority } from '../data/types';

@Component({
  selector: 'app-guide',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Question Guide</h1>
    <p class="muted">
      All 22 scored question types in the test as delivered from 7 August 2025, including the two new ones.
      Priorities are tuned for your specific targets: with Speaking 88 and Writing 85 required, anything feeding
      those two skills is critical; pure MCQ types are deliberately rated low.
    </p>

    <div class="callout">
      Cross-scoring is the heart of PTE strategy. Repeat Sentence feeds Listening AND Speaking.
      Write from Dictation feeds Listening AND Writing. Fill in the Blanks (R&W) feeds Reading AND Writing.
      Master the dual-skill tasks and every score moves at once.
    </div>

    <div class="tabs">
      <button class="tab" [class.active]="partFilter() === 'all'" type="button" (click)="partFilter.set('all')">All parts</button>
      <button class="tab" [class.active]="partFilter() === 'Speaking & Writing'" type="button" (click)="partFilter.set('Speaking & Writing')">Speaking & Writing</button>
      <button class="tab" [class.active]="partFilter() === 'Reading'" type="button" (click)="partFilter.set('Reading')">Reading</button>
      <button class="tab" [class.active]="partFilter() === 'Listening'" type="button" (click)="partFilter.set('Listening')">Listening</button>
    </div>
    <div class="tabs" style="margin-top:-6px">
      <button class="tab" [class.active]="prioFilter() === 'all'" type="button" (click)="prioFilter.set('all')">Any priority</button>
      <button class="tab" [class.active]="prioFilter() === 'critical'" type="button" (click)="prioFilter.set('critical')">Critical only</button>
      <button class="tab" [class.active]="prioFilter() === 'high'" type="button" (click)="prioFilter.set('high')">High</button>
    </div>

    @for (qt of filtered(); track qt.id) {
      <details class="acc">
        <summary>
          {{ qt.name }}
          <span class="chip" [class]="'chip ' + prioClass(qt.priority)">{{ qt.priority }}</span>
          @for (skill of qt.skills; track skill) {
            <span class="chip chip-skill">{{ skill }}</span>
          }
          <span class="muted small" style="margin-left:auto">{{ qt.approxItems }}</span>
        </summary>
        <div class="acc-body">
          <p><strong>Task.</strong> {{ qt.task }}</p>
          <p class="muted small"><strong>Timing.</strong> {{ qt.timing }}</p>
          <p><strong>Why this priority.</strong> {{ qt.why }}</p>
          <p style="margin-bottom:4px"><strong>How to play it:</strong></p>
          <ul>
            @for (s of qt.strategies; track $index) {
              <li>{{ s }}</li>
            }
          </ul>
          @if (qt.framework) {
            <p style="margin-bottom:4px"><strong>Framework:</strong></p>
            <ul>
              @for (f of qt.framework; track $index) {
                <li><em>{{ f }}</em></li>
              }
            </ul>
          }
          @if (qt.trap) {
            <div class="callout warn"><strong>Trap:</strong> {{ qt.trap }}</div>
          }
        </div>
      </details>
    }
  `
})
export class GuideComponent {
  readonly partFilter = signal<'all' | 'Speaking & Writing' | 'Reading' | 'Listening'>('all');
  readonly prioFilter = signal<'all' | Priority>('all');

  readonly filtered = computed(() =>
    QUESTION_TYPES
      .filter(q => this.partFilter() === 'all' || q.part === this.partFilter())
      .filter(q => this.prioFilter() === 'all' || q.priority === this.prioFilter())
  );

  prioClass(p: Priority): string {
    switch (p) {
      case 'critical': return 'chip-crit';
      case 'high': return 'chip-high';
      case 'medium': return 'chip-med';
      case 'low': return 'chip-low';
    }
  }
}
