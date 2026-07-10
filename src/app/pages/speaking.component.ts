import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TimerComponent } from '../shared/timer.component';
import { RecorderComponent } from '../shared/recorder.component';
import { TtsButtonComponent } from '../shared/tts-button.component';
import { SpeechService } from '../services/speech.service';
import {
  DESCRIBE_IMAGES, GROUP_DISCUSSIONS, READ_ALOUD_ITEMS, REPEAT_SENTENCES,
  RESPOND_SITUATIONS, RETELL_LECTURES, SHORT_QUESTIONS
} from '../data/speaking-data';
import { DescribeImageItem } from '../data/types';

type Tab = 'ra' | 'rs' | 'di' | 'rl' | 'rts' | 'sgd' | 'asq';

interface PieSlice {
  d: string;
  color: string;
  label: string;
  value: number;
  pct: number;
}

const CHART_COLORS = ['#4f8cff', '#2dd4a7', '#f0b429', '#ef6461', '#9aa4b2'];

@Component({
  selector: 'app-speaking',
  standalone: true,
  imports: [TimerComponent, RecorderComponent, TtsButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Speaking <span class="chip chip-crit">target 88</span></h1>
    <p class="muted">
      An 88 is earned on oral fluency and pronunciation: steady pace, no restarts, natural stress.
      Record everything, listen back, and be ruthless about hesitations.
    </p>

    <div class="tabs">
      <button class="tab" [class.active]="tab() === 'ra'" type="button" (click)="setTab('ra')">Read Aloud</button>
      <button class="tab" [class.active]="tab() === 'rs'" type="button" (click)="setTab('rs')">Repeat Sentence</button>
      <button class="tab" [class.active]="tab() === 'di'" type="button" (click)="setTab('di')">Describe Image</button>
      <button class="tab" [class.active]="tab() === 'rl'" type="button" (click)="setTab('rl')">Re-tell Lecture</button>
      <button class="tab" [class.active]="tab() === 'rts'" type="button" (click)="setTab('rts')">Respond to Situation</button>
      <button class="tab" [class.active]="tab() === 'sgd'" type="button" (click)="setTab('sgd')">Group Discussion</button>
      <button class="tab" [class.active]="tab() === 'asq'" type="button" (click)="setTab('asq')">Short Questions</button>
    </div>

    @switch (tab()) {

      @case ('ra') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Read Aloud · {{ raIdx() + 1 }} / {{ raItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="raIdx.set(prev(raIdx(), raItems.length))">Previous</button>
              <button class="btn ghost sm" type="button" (click)="raIdx.set(next(raIdx(), raItems.length))">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">Chunk at punctuation, stress the content words, and never restart. Prep, then record within 40 seconds.</p>
          <p style="font-size:1.05rem; line-height:1.8">{{ raItems[raIdx()].text }}</p>
          <app-timer [seconds]="35" label="preparation"></app-timer>
          <hr class="divider">
          <app-recorder [maxSeconds]="40"></app-recorder>
        </div>
      }

      @case ('rs') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Repeat Sentence · {{ rsIdx() + 1 }} / {{ rsItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="rsNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="rsNav(1)">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">Play once, repeat immediately. Listen for meaning, hold the rhythm, start speaking within a second.</p>
          <app-tts-button [text]="rsItems[rsIdx()]" label="Play sentence"></app-tts-button>
          <hr class="divider">
          <app-recorder [maxSeconds]="15"></app-recorder>
          <hr class="divider">
          @if (rsReveal()) {
            <p><strong>Sentence:</strong> {{ rsItems[rsIdx()] }}</p>
          } @else {
            <button class="btn ghost sm" type="button" (click)="rsReveal.set(true)">Reveal sentence</button>
          }
        </div>
      }

      @case ('di') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Describe Image · {{ diIdx() + 1 }} / {{ diItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="diNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="diNav(1)">Next</button>
            </div>
          </div>
          <h3 style="margin-top:14px">{{ di().title }} <span class="muted small">({{ di().unit }})</span></h3>

          @if (di().kind === 'bar') {
            <svg viewBox="0 0 460 250" style="width:100%; max-width:560px">
              @for (bar of barRects(di()); track $index) {
                <rect [attr.x]="bar.x" [attr.y]="bar.y" [attr.width]="bar.w" [attr.height]="bar.h" fill="#4f8cff" rx="3"></rect>
                <text [attr.x]="bar.x + bar.w / 2" [attr.y]="bar.y - 6" text-anchor="middle" fill="#9aa4b2" font-size="12">{{ bar.value }}</text>
                <text [attr.x]="bar.x + bar.w / 2" [attr.y]="238" text-anchor="middle" fill="#9aa4b2" font-size="11">{{ bar.label }}</text>
              }
              <line x1="30" y1="220" x2="450" y2="220" stroke="#232a35" stroke-width="1"></line>
            </svg>
          }

          @if (di().kind === 'line') {
            <svg viewBox="0 0 460 250" style="width:100%; max-width:560px">
              <polyline [attr.points]="linePoints(di())" fill="none" stroke="#2dd4a7" stroke-width="2.5"></polyline>
              @for (pt of lineCoords(di()); track $index) {
                <circle [attr.cx]="pt.x" [attr.cy]="pt.y" r="4" fill="#2dd4a7"></circle>
                <text [attr.x]="pt.x" [attr.y]="pt.y - 10" text-anchor="middle" fill="#9aa4b2" font-size="12">{{ pt.value }}</text>
                <text [attr.x]="pt.x" [attr.y]="238" text-anchor="middle" fill="#9aa4b2" font-size="11">{{ pt.label }}</text>
              }
              <line x1="30" y1="220" x2="450" y2="220" stroke="#232a35" stroke-width="1"></line>
            </svg>
          }

          @if (di().kind === 'pie') {
            <div class="row" style="align-items:flex-start">
              <svg viewBox="0 0 220 220" style="width:220px; flex:0 0 auto">
                @for (slice of pieSlices(di()); track $index) {
                  <path [attr.d]="slice.d" [attr.fill]="slice.color"></path>
                }
              </svg>
              <ul style="list-style:none; padding:0">
                @for (slice of pieSlices(di()); track $index) {
                  <li class="row" style="gap:8px; margin:6px 0">
                    <span [style.background]="slice.color" style="width:14px; height:14px; border-radius:4px; display:inline-block"></span>
                    <span>{{ slice.label }}: <strong>{{ slice.value }}%</strong></span>
                  </li>
                }
              </ul>
            </div>
          }

          @if (di().kind === 'table') {
            <table class="table" style="max-width:420px">
              <thead><tr><th>Category</th><th>Value ({{ di().unit }})</th></tr></thead>
              <tbody>
                @for (label of di().labels; track $index) {
                  <tr><td>{{ label }}</td><td>{{ di().values[$index] }}</td></tr>
                }
              </tbody>
            </table>
          }

          <app-timer [seconds]="25" label="preparation"></app-timer>
          <hr class="divider">
          <app-recorder [maxSeconds]="40"></app-recorder>
          <hr class="divider">
          @if (diModel()) {
            <div class="callout"><strong>Model response:</strong> {{ di().model }}</div>
          } @else {
            <button class="btn ghost sm" type="button" (click)="diModel.set(true)">Show model response</button>
          }
        </div>
      }

      @case ('rl') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Re-tell Lecture · {{ rlIdx() + 1 }} / {{ rlItems.length }} · {{ rlItems[rlIdx()].topic }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="rlNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="rlNav(1)">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">Two-column notes: keywords left, numbers right. Capture topic, claim, two supports, one example, conclusion.</p>
          <app-tts-button [text]="rlItems[rlIdx()].script" label="Play lecture"></app-tts-button>
          <app-timer [seconds]="10" label="preparation after audio"></app-timer>
          <hr class="divider">
          <app-recorder [maxSeconds]="40"></app-recorder>
          <hr class="divider">
          <div class="row">
            @if (!rlTranscript()) {
              <button class="btn ghost sm" type="button" (click)="rlTranscript.set(true)">Show transcript</button>
            }
            @if (!rlModel()) {
              <button class="btn ghost sm" type="button" (click)="rlModel.set(true)">Show model retell</button>
            }
          </div>
          @if (rlTranscript()) {
            <p class="muted" style="margin-top:10px"><strong>Transcript:</strong> {{ rlItems[rlIdx()].script }}</p>
          }
          @if (rlModel()) {
            <div class="callout"><strong>Model retell:</strong> {{ rlItems[rlIdx()].model }}</div>
          }
        </div>
      }

      @case ('rts') {
        <div class="card">
          <div class="spread">
            <div class="card-title">
              Respond to a Situation · {{ rtsIdx() + 1 }} / {{ rtsItems.length }}
              <span class="chip chip-med">{{ rtsItems[rtsIdx()].register }}</span>
            </div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="rtsNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="rtsNav(1)">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">Structure: acknowledge, purpose, reason with a concrete detail, proposed action, polite close. Match the register.</p>
          <p style="font-size:1.02rem">{{ rtsItems[rtsIdx()].situation }}</p>
          <app-tts-button [text]="rtsItems[rtsIdx()].situation" label="Hear the situation"></app-tts-button>
          <app-timer [seconds]="20" label="preparation"></app-timer>
          <hr class="divider">
          <app-recorder [maxSeconds]="40"></app-recorder>
          <hr class="divider">
          @if (rtsModel()) {
            <div class="callout"><strong>Model response:</strong> {{ rtsItems[rtsIdx()].model }}</div>
          } @else {
            <button class="btn ghost sm" type="button" (click)="rtsModel.set(true)">Show model response</button>
          }
        </div>
      }

      @case ('sgd') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Summarize Group Discussion · {{ sgdIdx() + 1 }} / {{ sgdItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="sgdNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="sgdNav(1)">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">
            Three-row note grid: one row per speaker, stance plus one reason each. Then speak for up to 2 minutes:
            topic, each speaker's view, agreements or tension, outcome.
          </p>
          <p><strong>Topic:</strong> {{ sgdItems[sgdIdx()].topic }}</p>
          <app-tts-button [dialogue]="sgdItems[sgdIdx()].lines" label="Play discussion"></app-tts-button>
          <hr class="divider">
          <app-recorder [maxSeconds]="120"></app-recorder>
          <hr class="divider">
          <div class="row">
            @if (!sgdTranscript()) {
              <button class="btn ghost sm" type="button" (click)="sgdTranscript.set(true)">Show transcript</button>
            }
            @if (!sgdModel()) {
              <button class="btn ghost sm" type="button" (click)="sgdModel.set(true)">Show model summary</button>
            }
          </div>
          @if (sgdTranscript()) {
            <div style="margin-top:10px">
              @for (line of sgdItems[sgdIdx()].lines; track $index) {
                <p class="small"><strong>{{ line.speaker }}:</strong> {{ line.text }}</p>
              }
            </div>
          }
          @if (sgdModel()) {
            <div class="callout"><strong>Model summary:</strong> {{ sgdItems[sgdIdx()].model }}</div>
          }
        </div>
      }

      @case ('asq') {
        <div class="card">
          <div class="spread">
            <div class="card-title">Answer Short Question · {{ asqIdx() + 1 }} / {{ asqItems.length }}</div>
            <div class="row">
              <button class="btn ghost sm" type="button" (click)="asqNav(-1)">Previous</button>
              <button class="btn ghost sm" type="button" (click)="asqNav(1)">Next</button>
            </div>
          </div>
          <p class="callout" style="margin-top:10px">Play, answer out loud in one or two words immediately, then check.</p>
          <app-tts-button [text]="asqItems[asqIdx()].q" label="Play question"></app-tts-button>
          <hr class="divider">
          @if (asqReveal()) {
            <p><strong>Question:</strong> {{ asqItems[asqIdx()].q }}</p>
            <p><strong>Answer:</strong> {{ asqItems[asqIdx()].a }}</p>
          } @else {
            <button class="btn ghost sm" type="button" (click)="asqReveal.set(true)">Reveal answer</button>
          }
        </div>
      }
    }
  `
})
export class SpeakingComponent {
  private readonly speech = inject(SpeechService);

  readonly tab = signal<Tab>('ra');

  readonly raItems = READ_ALOUD_ITEMS;
  readonly rsItems = REPEAT_SENTENCES;
  readonly diItems = DESCRIBE_IMAGES;
  readonly rlItems = RETELL_LECTURES;
  readonly rtsItems = RESPOND_SITUATIONS;
  readonly sgdItems = GROUP_DISCUSSIONS;
  readonly asqItems = SHORT_QUESTIONS;

  readonly raIdx = signal(0);
  readonly rsIdx = signal(0);
  readonly diIdx = signal(0);
  readonly rlIdx = signal(0);
  readonly rtsIdx = signal(0);
  readonly sgdIdx = signal(0);
  readonly asqIdx = signal(0);

  readonly rsReveal = signal(false);
  readonly diModel = signal(false);
  readonly rlTranscript = signal(false);
  readonly rlModel = signal(false);
  readonly rtsModel = signal(false);
  readonly sgdTranscript = signal(false);
  readonly sgdModel = signal(false);
  readonly asqReveal = signal(false);

  readonly di = computed<DescribeImageItem>(() => this.diItems[this.diIdx()]);

  setTab(t: Tab): void {
    this.speech.stop();
    this.tab.set(t);
  }

  next(i: number, len: number): number {
    return (i + 1) % len;
  }

  prev(i: number, len: number): number {
    return (i - 1 + len) % len;
  }

  rsNav(dir: number): void {
    this.speech.stop();
    this.rsReveal.set(false);
    this.rsIdx.update(i => (i + dir + this.rsItems.length) % this.rsItems.length);
  }

  diNav(dir: number): void {
    this.diModel.set(false);
    this.diIdx.update(i => (i + dir + this.diItems.length) % this.diItems.length);
  }

  rlNav(dir: number): void {
    this.speech.stop();
    this.rlTranscript.set(false);
    this.rlModel.set(false);
    this.rlIdx.update(i => (i + dir + this.rlItems.length) % this.rlItems.length);
  }

  rtsNav(dir: number): void {
    this.speech.stop();
    this.rtsModel.set(false);
    this.rtsIdx.update(i => (i + dir + this.rtsItems.length) % this.rtsItems.length);
  }

  sgdNav(dir: number): void {
    this.speech.stop();
    this.sgdTranscript.set(false);
    this.sgdModel.set(false);
    this.sgdIdx.update(i => (i + dir + this.sgdItems.length) % this.sgdItems.length);
  }

  asqNav(dir: number): void {
    this.speech.stop();
    this.asqReveal.set(false);
    this.asqIdx.update(i => (i + dir + this.asqItems.length) % this.asqItems.length);
  }

  /* ---------- chart geometry ---------- */

  barRects(item: DescribeImageItem): { x: number; y: number; w: number; h: number; label: string; value: number }[] {
    const max = Math.max(...item.values);
    const n = item.values.length;
    const plotW = 420;
    const gap = 18;
    const w = (plotW - gap * (n + 1)) / n;
    return item.values.map((v, i) => {
      const h = (v / max) * 170;
      return {
        x: 30 + gap + i * (w + gap),
        y: 220 - h,
        w,
        h,
        label: item.labels[i],
        value: v
      };
    });
  }

  lineCoords(item: DescribeImageItem): { x: number; y: number; label: string; value: number }[] {
    const max = Math.max(...item.values);
    const min = Math.min(...item.values);
    const range = max - min || 1;
    const n = item.values.length;
    return item.values.map((v, i) => ({
      x: 45 + (i * 390) / (n - 1),
      y: 210 - ((v - min) / range) * 150,
      label: item.labels[i],
      value: v
    }));
  }

  linePoints(item: DescribeImageItem): string {
    return this.lineCoords(item).map(p => `${p.x},${p.y}`).join(' ');
  }

  pieSlices(item: DescribeImageItem): PieSlice[] {
    const total = item.values.reduce((a, b) => a + b, 0);
    const cx = 110;
    const cy = 110;
    const r = 95;
    let angle = -Math.PI / 2;
    return item.values.map((v, i) => {
      const sweep = (v / total) * Math.PI * 2;
      const x1 = cx + r * Math.cos(angle);
      const y1 = cy + r * Math.sin(angle);
      const end = angle + sweep;
      const x2 = cx + r * Math.cos(end);
      const y2 = cy + r * Math.sin(end);
      const large = sweep > Math.PI ? 1 : 0;
      angle = end;
      return {
        d: `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`,
        color: CHART_COLORS[i % CHART_COLORS.length],
        label: item.labels[i],
        value: v,
        pct: Math.round((v / total) * 100)
      };
    });
  }
}
