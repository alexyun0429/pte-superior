import {
  ChangeDetectionStrategy, Component, Input, OnDestroy, signal
} from '@angular/core';

/**
 * Microphone recorder for speaking practice. Uses the browser MediaRecorder
 * API; recordings stay in memory and are never uploaded anywhere.
 * Requires localhost or https (ng serve on localhost qualifies).
 */
@Component({
  selector: 'app-recorder',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row">
      @if (state() === 'idle' || state() === 'done') {
        <button class="btn danger sm" type="button" (click)="start()">
          {{ state() === 'done' ? 'Record again' : 'Record' }}
        </button>
      }
      @if (state() === 'recording') {
        <button class="btn sm" type="button" (click)="stop()">Stop</button>
        <span class="time-big" style="color: var(--danger)">● {{ elapsed() }}s / {{ maxSeconds }}s</span>
      }
      @if (error()) {
        <span class="muted small">{{ error() }}</span>
      }
    </div>
    @if (audioUrl(); as url) {
      <audio controls [src]="url"></audio>
    }
  `
})
export class RecorderComponent implements OnDestroy {
  /** Auto-stop after this many seconds, mirroring PTE answer windows. */
  @Input() maxSeconds = 40;

  readonly state = signal<'idle' | 'recording' | 'done'>('idle');
  readonly elapsed = signal(0);
  readonly error = signal('');
  readonly audioUrl = signal<string | null>(null);

  private recorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: Blob[] = [];
  private tick: ReturnType<typeof setInterval> | null = null;

  async start(): Promise<void> {
    this.error.set('');
    if (!navigator.mediaDevices?.getUserMedia) {
      this.error.set('Microphone not available. Run the app via "npm start" (localhost) and allow mic access.');
      return;
    }
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      this.error.set('Microphone permission denied. Allow access in the browser address bar.');
      return;
    }
    this.chunks = [];
    this.recorder = new MediaRecorder(this.stream);
    this.recorder.ondataavailable = e => this.chunks.push(e.data);
    this.recorder.onstop = () => {
      const blob = new Blob(this.chunks, { type: this.recorder?.mimeType || 'audio/webm' });
      const prev = this.audioUrl();
      if (prev) URL.revokeObjectURL(prev);
      this.audioUrl.set(URL.createObjectURL(blob));
      this.state.set('done');
    };
    this.recorder.start();
    this.state.set('recording');
    this.elapsed.set(0);
    this.tick = setInterval(() => {
      this.elapsed.update(v => v + 1);
      if (this.elapsed() >= this.maxSeconds) this.stop();
    }, 1000);
  }

  stop(): void {
    if (this.tick !== null) {
      clearInterval(this.tick);
      this.tick = null;
    }
    if (this.recorder && this.recorder.state !== 'inactive') {
      this.recorder.stop();
    }
    this.stream?.getTracks().forEach(t => t.stop());
    this.stream = null;
  }

  ngOnDestroy(): void {
    this.stop();
    const url = this.audioUrl();
    if (url) URL.revokeObjectURL(url);
  }
}
