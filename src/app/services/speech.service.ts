import { Injectable, signal } from '@angular/core';

export interface DialogueLine {
  speaker: string;
  text: string;
}

/**
 * Thin wrapper around the browser's built-in SpeechSynthesis API.
 * No external services or keys required; everything runs offline
 * once the browser has loaded its voices.
 */
@Injectable({ providedIn: 'root' })
export class SpeechService {
  readonly supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  readonly speaking = signal(false);

  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (this.supported) {
      this.voices = speechSynthesis.getVoices();
      // Voices often load asynchronously.
      speechSynthesis.onvoiceschanged = () => {
        this.voices = speechSynthesis.getVoices();
      };
    }
  }

  /** English voices, preferring en-AU then en-GB then en-US then any en-*. */
  private englishVoices(): SpeechSynthesisVoice[] {
    const en = this.voices.filter(v => v.lang.toLowerCase().startsWith('en'));
    const rank = (v: SpeechSynthesisVoice): number => {
      const l = v.lang.toLowerCase();
      if (l.includes('au')) return 0;
      if (l.includes('gb')) return 1;
      if (l.includes('us')) return 2;
      return 3;
    };
    return [...en].sort((a, b) => rank(a) - rank(b));
  }

  speak(text: string, rate = 1, onEnd?: () => void): void {
    if (!this.supported) {
      onEnd?.();
      return;
    }
    this.stop();
    const u = new SpeechSynthesisUtterance(text);
    const voice = this.englishVoices()[0];
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onstart = () => this.speaking.set(true);
    const done = () => {
      this.speaking.set(false);
      onEnd?.();
    };
    u.onend = done;
    u.onerror = done;
    speechSynthesis.speak(u);
  }

  /**
   * Reads a multi-speaker script (Summarize Group Discussion practice).
   * Uses distinct voices when the OS provides them; otherwise varies pitch
   * so the three speakers remain distinguishable.
   */
  speakDialogue(lines: DialogueLine[], rate = 1, onEnd?: () => void): void {
    if (!this.supported || lines.length === 0) {
      onEnd?.();
      return;
    }
    this.stop();
    const voices = this.englishVoices();
    const speakers = [...new Set(lines.map(l => l.speaker))];
    const pitches = [1, 0.82, 1.18];

    const utterances = lines.map(line => {
      const u = new SpeechSynthesisUtterance(line.text);
      const idx = speakers.indexOf(line.speaker) % 3;
      const voice = voices[idx] ?? voices[0];
      if (voice) u.voice = voice;
      // If we could not find three distinct voices, vary the pitch instead.
      if (voices.length < 3) u.pitch = pitches[idx];
      u.rate = rate;
      return u;
    });

    utterances.forEach((u, i) => {
      if (i === utterances.length - 1) {
        const done = () => {
          this.speaking.set(false);
          onEnd?.();
        };
        u.onend = done;
        u.onerror = done;
      }
    });

    this.speaking.set(true);
    utterances.forEach(u => speechSynthesis.speak(u));
  }

  stop(): void {
    if (this.supported) {
      speechSynthesis.cancel();
      this.speaking.set(false);
    }
  }
}
