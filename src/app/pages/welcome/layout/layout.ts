import { Component, effect, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
  host: { '(window:scroll)': 'onScroll()' }
})
export class Layout {
  menuOuvert = signal(false);
  scrolled = signal(false);
  theme = signal<'dark' | 'light'>(localStorage.getItem('theme') === 'light' ? 'light' : 'dark');

  constructor() {
    effect(() => {
      document.documentElement.dataset['theme'] = this.theme();
      localStorage.setItem('theme', this.theme());
    });
  }

  onScroll() { this.scrolled.set(window.scrollY > 20); }
  basculerTheme() { this.theme.update(t => t === 'dark' ? 'light' : 'dark'); }
}
