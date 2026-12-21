import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface FAQItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-4">
      <div *ngFor="let item of faqs; let i = index"
        class="bg-surface rounded-lg border border-gray-200 overflow-hidden">
        <button (click)="toggleItem(i)"
          class="w-full px-6 py-4 text-left font-semibold text-primary-800 hover:bg-gray-50 transition flex justify-between items-center">
          {{ item.question }}
          <span class="text-xl transition-transform" [class.rotate-45]="expanded[i]()">+</span>
        </button>
        <div *ngIf="expanded[i]()" class="px-6 py-4 bg-gray-50 border-t text-gray-700">
          {{ item.answer }}
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class FAQComponent {
  @Input() faqs: FAQItem[] = [];
  expanded = signal<boolean[]>([]);

  ngOnInit() {
    this.expanded.set(new Array(this.faqs.length).fill(false));
  }

  toggleItem(index: number) {
    const current = this.expanded();
    current[index] = !current[index];
    this.expanded.set([...current]);
  }
}
