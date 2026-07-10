import {
  ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges,
  OnDestroy, Output, signal
} from '@angular/core';

/**
 * Simple countdown used for prep/answer phases across all practice modules.
 */
@Component({
  selector: 'app-timer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row">
      <span class="time-big" [style.color]="remaining() <= 5 && running() ? 'var(--danger)' : ''">
        {{ display() }}
      </span>
      <span class="muted small">{{ label }}</span>
      @if (!running() && remaining() > 0 && remaining() !== seconds) {
        <button class="btn ghost sm" type="button" (click)="start()">Resume</button>
      } @else if (!running() && remaining() === seconds) {
        <button class="btn sm" type="button" (click)="start()">Start</button>
      } @else if (running()) {
        <button class="btn ghost sm" type="button" (click)="pause()">Pause</button>
      }
      <button class="btn ghost sm" type="button" (click)="reset()">Reset</button>
    </div>
    <div class="timerbar"><div class="fill" [style.width.%]="pct()"></div></div>
  `
})
export class TimerComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) seconds = 60;
  @Input() label = '';
  @Input() autoStart = false;
  @Output() finished = new EventEmitter<void>();

  readonly remaining = signal(60);
  readonly running = signal(false);
  private intervalId: ReturnType<typeof setInterval> | null = null;

  ngOnChanges(): void {
    this.reset();
    if (this.autoStart) this.start();
  }

  ngOnDestroy(): void {
    this.clear();
  }

  display(): string {
    const r = this.remaining();
    const m = Math.floor(r / 60);
    const s = r % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  pct(): number {
    return this.seconds === 0 ? 0 : (this.remaining() / this.seconds) * 100;
  }

  start(): void {
    if (this.running() || this.remaining() <= 0) return;
    this.running.set(true);
    this.intervalId = setInterval(() => {
      this.remaining.update(r => r - 1);
      if (this.remaining() <= 0) {
        this.clear();
        this.finished.emit();
      }
    }, 1000);
  }

  pause(): void {
    this.clear();
  }

  reset(): void {
    this.clear();
    this.remaining.set(this.seconds);
  }

  private clear(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.running.set(false);
  }
}
