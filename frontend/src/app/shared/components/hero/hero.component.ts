import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="'relative py-20 md:py-32 px-4 ' + bgClass">
      <div class="container text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-6">{{ title }}</h1>
        <p class="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto">{{ subtitle }}</p>
        <button *ngIf="ctaText" (click)="onCTAClick()"
          class="px-8 py-3 bg-accent-gold text-primary-800 font-semibold rounded-lg hover:bg-opacity-90 transition">
          {{ ctaText }}
        </button>
      </div>
    </div>
  `,
  styles: []
})
export class HeroComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() ctaText: string = '';
  @Input() bgClass: string = 'bg-gradient-to-r from-primary-800 to-primary-600';

  onCTAClick() {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }
}
