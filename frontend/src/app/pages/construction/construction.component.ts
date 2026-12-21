import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { FAQComponent, FAQItem } from '../../shared/components/faq/faq.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-construction',
  standalone: true,
  imports: [CommonModule, HeroComponent, ServiceCardComponent, FAQComponent, CTABannerComponent],
  template: `
    <app-hero title="Civil Construction Projects" subtitle="Complete construction solutions from planning to execution" ctaText="Get Quote"></app-hero>
    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-6 text-primary-800">Construction Services</h2>
        <p class="text-lg text-gray-700 mb-12">We deliver complete construction solutions with modern techniques, quality materials, and expert oversight.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <app-service-card icon="🏗️" title="Building Design" description="Architectural planning and design" [services]="[]"></app-service-card>
          <app-service-card icon="📐" title="Project Management" description="End-to-end project coordination" [services]="[]"></app-service-card>
          <app-service-card icon="🔨" title="Renovation Services" description="Residential and commercial renovation" [services]="[]"></app-service-card>
          <app-service-card icon="🏢" title="Structural Engineering" description="Advanced structural design and analysis" [services]="[]"></app-service-card>
          <app-service-card icon="📋" title="Permits & Compliance" description="All legal and regulatory approvals" [services]="[]"></app-service-card>
          <app-service-card icon="✅" title="Quality Assurance" description="Rigorous quality checks throughout" [services]="[]"></app-service-card>
        </div>
      </div>
    </section>
    <section class="py-16 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">Construction Process</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">📋</div>
            <h3 class="font-bold text-lg mb-2">Planning</h3>
            <p class="text-gray-600">Detailed planning and site assessment</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">🔨</div>
            <h3 class="font-bold text-lg mb-2">Execution</h3>
            <p class="text-gray-600">Professional construction management</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">✓</div>
            <h3 class="font-bold text-lg mb-2">Completion</h3>
            <p class="text-gray-600">Final inspection and handover</p>
          </div>
        </div>
      </div>
    </section>
    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">FAQs</h2>
        <app-faq [faqs]="faqs"></app-faq>
      </div>
    </section>
    <app-cta-banner></app-cta-banner>
  `,
  styles: []
})
export class ConstructionComponent {
  faqs: FAQItem[] = [
    { question: 'What types of projects do you handle?', answer: 'Residential, commercial, industrial, and infrastructure projects.' },
    { question: 'How do you ensure quality?', answer: 'Regular inspections, certified materials, and experienced workforce.' },
    { question: 'What is the typical project timeline?', answer: 'Varies by project scope, usually 6-18 months for major projects.' },
    { question: 'Do you provide warranty?', answer: 'Yes, 5-year structural warranty on all construction work.' },
    { question: 'Can you work within budget constraints?', answer: 'Absolutely, we provide transparent costing and flexible payment plans.' }
  ];
}
