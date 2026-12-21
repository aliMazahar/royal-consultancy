import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-primary-800 text-white sticky top-0 z-50 shadow-lg">
      <div class="container flex justify-between items-center py-4">
        <div class="flex items-center gap-2">
          <span class="text-2xl font-bold">👑</span>
          <h1 class="text-xl font-bold">Royal Consultancy</h1>
        </div>

        <button (click)="toggleMenu()" class="md:hidden text-2xl">
          {{ mobileMenuOpen() ? '✕' : '☰' }}
        </button>

        <nav [class.hidden]="!mobileMenuOpen()" class="md:flex hidden gap-8">
          <a routerLink="/" class="hover:text-accent-gold transition">Home</a>
          <div class="relative group">
            <button class="hover:text-accent-gold transition">Services ▼</button>
            <div class="absolute hidden group-hover:block bg-primary-700 py-2 w-56 rounded">
              <a routerLink="/logistics" class="block px-4 py-2 hover:bg-primary-600">Logistics</a>
              <a routerLink="/education" class="block px-4 py-2 hover:bg-primary-600">Education & Tuition</a>
              <a routerLink="/trainings" class="block px-4 py-2 hover:bg-primary-600">Trainings</a>
              <a routerLink="/catering" class="block px-4 py-2 hover:bg-primary-600">Catering</a>
              <a routerLink="/construction" class="block px-4 py-2 hover:bg-primary-600">Construction</a>
              <a routerLink="/hr-recruitment" class="block px-4 py-2 hover:bg-primary-600">HR & Recruitment</a>
              <a routerLink="/tax-filing" class="block px-4 py-2 hover:bg-primary-600">Tax Filing</a>
              <a routerLink="/real-estate" class="block px-4 py-2 hover:bg-primary-600">Real Estate</a>
            </div>
          </div>
          <a routerLink="/contact" class="hover:text-accent-gold transition">Contact</a>
        </nav>
      </div>

      <nav *ngIf="mobileMenuOpen()" class="md:hidden bg-primary-700 pb-4 space-y-2">
        <a routerLink="/" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Home</a>
        <a routerLink="/logistics" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Logistics</a>
        <a routerLink="/education" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Education</a>
        <a routerLink="/trainings" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Trainings</a>
        <a routerLink="/catering" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Catering</a>
        <a routerLink="/construction" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Construction</a>
        <a routerLink="/hr-recruitment" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">HR</a>
        <a routerLink="/tax-filing" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Tax Filing</a>
        <a routerLink="/real-estate" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Real Estate</a>
        <a routerLink="/contact" (click)="toggleMenu()" class="block px-4 py-2 hover:bg-primary-600">Contact</a>
      </nav>
    </header>
  `,
  styles: []
})
export class HeaderComponent {
  mobileMenuOpen = signal(false);

  toggleMenu() {
    this.mobileMenuOpen.update(v => !v);
  }
}
