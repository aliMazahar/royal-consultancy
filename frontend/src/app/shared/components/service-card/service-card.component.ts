import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 border-t-4" [ngStyle]="{'border-top-color': '#0A2342'}">
      <div class="text-4xl mb-4">{{ icon }}</div>
      <h3 class="text-xl font-bold text-primary-800 mb-2">{{ title }}</h3>
      <p class="text-gray-600 mb-4">{{ description }}</p>
      <ul class="space-y-2 mb-6">
        <li *ngFor="let service of services" class="text-sm text-gray-700 flex items-start">
          <span class="text-accent-gold mr-2">✓</span>{{ service }}
        </li>
      </ul>
      <button *ngIf="link" [routerLink]="link"
        class="w-full px-4 py-2 bg-primary-800 text-white rounded hover:bg-primary-700 transition font-semibold">
        Get a Quote
      </button>
    </div>
  `,
  styles: []
})
export class ServiceCardComponent {
  @Input() icon: string = '📊';
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() services: string[] = [];
  @Input() link: string | null = null;
}
