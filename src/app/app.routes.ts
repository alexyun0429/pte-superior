import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    title: 'Dashboard | PTE Superior',
    loadComponent: () => import('./pages/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'guide',
    title: 'Question Guide | PTE Superior',
    loadComponent: () => import('./pages/guide.component').then(m => m.GuideComponent)
  },
  {
    path: 'speaking',
    title: 'Speaking | PTE Superior',
    loadComponent: () => import('./pages/speaking.component').then(m => m.SpeakingComponent)
  },
  {
    path: 'writing',
    title: 'Writing | PTE Superior',
    loadComponent: () => import('./pages/writing.component').then(m => m.WritingComponent)
  },
  {
    path: 'reading',
    title: 'Reading | PTE Superior',
    loadComponent: () => import('./pages/reading.component').then(m => m.ReadingComponent)
  },
  {
    path: 'listening',
    title: 'Listening | PTE Superior',
    loadComponent: () => import('./pages/listening.component').then(m => m.ListeningComponent)
  },
  {
    path: 'flashcards',
    title: 'Flashcards | PTE Superior',
    loadComponent: () => import('./pages/flashcards.component').then(m => m.FlashcardsComponent)
  },
  {
    path: 'tips',
    title: 'Exam Tips | PTE Superior',
    loadComponent: () => import('./pages/tips.component').then(m => m.TipsComponent)
  },
  { path: '**', redirectTo: 'dashboard' }
];
