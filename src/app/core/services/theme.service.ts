import { Injectable, signal, effect } from '@angular/core';

export type AppTheme = 'warm-paper' | 'midnight-library';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly STORAGE_KEY = 'reading_tracker_theme';

  // Reactive state holding the active theme
  readonly currentTheme = signal<AppTheme>(this.getInitialTheme());

  constructor() {
    // Automatically runs whenever currentTheme() changes
    effect(() => {
      const theme = this.currentTheme();
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem(this.STORAGE_KEY, theme);
    });
  }

  setTheme(theme: AppTheme): void {
    this.currentTheme.set(theme);
  }

  toggleTheme(): void {
    const next: AppTheme =
      this.currentTheme() === 'warm-paper' ? 'midnight-library' : 'warm-paper';
    this.currentTheme.set(next);
  }

  private getInitialTheme(): AppTheme {
    const saved = localStorage.getItem(this.STORAGE_KEY) as AppTheme | null;
    if (saved === 'warm-paper' || saved === 'midnight-library') {
      return saved;
    }
    // Respect the user's OS/phone dark mode preference on first visit
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'midnight-library' : 'warm-paper';
  }
}