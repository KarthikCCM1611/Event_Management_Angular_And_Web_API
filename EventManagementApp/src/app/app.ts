import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth-service';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, UpperCasePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('Event Management App');
  currentTheme = signal<string | null>(localStorage.getItem("theme") ? localStorage.getItem("theme") : 'Dark');
  authSrc = inject(AuthService);
  router = inject(Router);
  userEmail = signal<string>("");
  ngOnInit(): void {
    this.applyTheme(this.currentTheme());
  }
  logout() {
    this.authSrc.logout();
    this.router.navigateByUrl("/login")
  }
  toggleTheme() {
    let theme = this.currentTheme() === 'Dark' ? 'light' : 'Dark';
    this.applyTheme(theme);
    this.currentTheme.set(theme);
    localStorage.setItem("theme", theme);
  }

  applyTheme(theme: string | null) {
    const root = document.documentElement;
    if (theme) {
      root.setAttribute("data-theme", theme);
    }
  }
}
