import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { FAQComponent, FAQItem } from '../../shared/components/faq/faq.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-real-estate',
  standalone: true,
  imports: [CommonModule, HeroComponent, ServiceCardComponent, FAQComponent, CTABannerComponent],
  template: `
    <app-hero title="Real Estate Services" subtitle="Complete solutions for buying, selling, and investing in property" ctaText="Browse Properties"></app-hero>
    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-6 text-primary-800">Real Estate Services</h2>
        <p class="text-lg text-gray-700 mb-12">We provide end-to-end real estate solutions with expert guidance on property transactions.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <app-service-card icon="🏠" title="Residential Properties" description="Flats, villas, and houses" [services]="[]"></app-service-card>
          <app-service-card icon="🏢" title="Commercial Properties" description="Office spaces and retail units" [services]="[]"></app-service-card>
          <app-service-card icon="🔑" title="Rental Management" description="Complete property management" [services]="[]"></app-service-card>
          <app-service-card icon="📊" title="Property Valuation" description="Fair market value assessment" [services]="[]"></app-service-card>
          <app-service-card icon="📋" title="Legal Documentation" description="All property paperwork and compliance" [services]="[]"></app-service-card>
          <app-service-card icon="💰" title="Investment Advisory" description="Property investment guidance" [services]="[]"></app-service-card>
        </div>
      </div>
    </section>
    <section class="py-16 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">Our Process</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">🔍</div>
            <h3 class="font-bold text-lg mb-2">Search & Analysis</h3>
            <p class="text-gray-600">Find best properties for your budget</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">📋</div>
            <h3 class="font-bold text-lg mb-2">Documentation</h3>
            <p class="text-gray-600">Complete legal verification</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">✓</div>
            <h3 class="font-bold text-lg mb-2">Completion</h3>
            <p class="text-gray-600">Smooth transaction closure</p>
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
export class RealEstateComponent {
  faqs: FAQItem[] = [
    { question: 'How long does property registration take?', answer: 'Typically 7-15 days after receiving all documents.' },
    { question: 'What are the hidden costs?', answer: 'Registration, stamp duty, and legal fees. We provide transparent cost breakdown.' },
    { question: 'Can I get a home loan?', answer: 'Yes, we assist in home loan documentation and processing.' },
    { question: 'What is the return on investment?', answer: 'Varies by location, typically 8-12% annual appreciation.' },
    { question: 'Do you handle NRI properties?', answer: 'Yes, we have expertise in NRI property transactions and documentation.' }
  ];
}
