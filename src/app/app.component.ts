import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ProgressService } from './services/progress.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark"></div>
          <div>
            <div class="brand-name">PTE Superior</div>
            <div class="brand-sub">189 visa trainer</div>
          </div>
        </div>

        <nav class="nav">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">Dashboard</a>
          <a routerLink="/guide" routerLinkActive="active" class="nav-link">Question Guide</a>
          <a routerLink="/speaking" routerLinkActive="active" class="nav-link">Speaking <span class="nav-tag crit">S 88</span></a>
          <a routerLink="/writing" routerLinkActive="active" class="nav-link">Writing <span class="nav-tag crit">W 85</span></a>
          <a routerLink="/reading" routerLinkActive="active" class="nav-link">Reading <span class="nav-tag">R 70</span></a>
          <a routerLink="/listening" routerLinkActive="active" class="nav-link">Listening <span class="nav-tag">L 69</span></a>
          <a routerLink="/flashcards" routerLinkActive="active" class="nav-link">Flashcards</a>
          <a routerLink="/tips" routerLinkActive="active" class="nav-link">Exam Tips</a>
        </nav>

        <div class="sidebar-foot">
          <div class="streak">Study streak: <strong>{{ progress.streak() }}</strong> day{{ progress.streak() === 1 ? '' : 's' }}</div>
          <div class="foot-note">Targets are the Home Affairs thresholds for PTE Academic sat on or after 7 Aug 2025.</div>
        </div>
      </aside>

      <main class="main">
        <router-outlet />
      </main>
    </div>
  `
})
export class AppComponent {
  readonly progress = inject(ProgressService);
}
