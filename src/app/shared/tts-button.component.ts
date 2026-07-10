import { ChangeDetectionStrategy, Component, Input, inject, signal } from '@angular/core';
import { SpeechService, DialogueLine } from '../services/speech.service';

/**
 * Play button backed by the browser's text-to-speech engine.
 * Pass either plain `text` or a multi-speaker `dialogue`.
 */
@Component({
  selector: 'app-tts-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (!speech.supported) {
      <span class="muted small">Text-to-speech is not supported in this browser.</span>
    } @else {
      <span class="row">
        <button class="btn sm" [class.ghost]="playing()" type="button" (click)="toggle()">
          {{ playing() ? 'Stop audio' : label }}
        </button>
        <label class="muted small">
          Speed
          <select class="select" style="width:auto; padding: 3px 8px; margin-left: 4px"
                  [value]="rate()" (change)="setRate($event)">
            <option value="0.85">0.85x</option>
            <option value="1">1x</option>
            <option value="1.15">1.15x</option>
          </select>
        </label>
      </span>
    }
  `
})
export class TtsButtonComponent {
  @Input() text = '';
  @Input() dialogue: DialogueLine[] | null = null;
  @Input() label = 'Play audio';

  readonly speech = inject(SpeechService);
  readonly playing = signal(false);
  readonly rate = signal(1);

  setRate(ev: Event): void {
    this.rate.set(Number((ev.target as HTMLSelectElement).value));
  }

  toggle(): void {
    if (this.playing()) {
      this.speech.stop();
      this.playing.set(false);
      return;
    }
    this.playing.set(true);
    const done = () => this.playing.set(false);
    if (this.dialogue?.length) {
      this.speech.speakDialogue(this.dialogue, this.rate(), done);
    } else {
      this.speech.speak(this.text, this.rate(), done);
    }
  }
}
