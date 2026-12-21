import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { FAQComponent, FAQItem } from '../../shared/components/faq/faq.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-tax-filing',
  standalone: true,
  imports: [CommonModule, HeroComponent, ServiceCardComponent, FAQComponent, CTABannerComponent],
  template: `
    <app-hero title="Income Tax & Financial Compliance" subtitle="Expert tax filing and financial advisory services" ctaText="Get Help"></app-hero>
    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-6 text-primary-800">Tax Services</h2>
        <p class="text-lg text-gray-700 mb-12">We ensure complete tax compliance and help optimize your financial position with expert guidance.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <app-service-card icon="📊" title="ITR Filing" description="Individual tax return filing" [services]="[]"></app-service-card>
          <app-service-card icon="🏢" title="Corporate Taxation" description="Business tax planning and filing" [services]="[]"></app-service-card>
          <app-service-card icon="📋" title="GST Compliance" description="GST return filing and registration" [services]="[]"></app-service-card>
          <app-service-card icon="💰" title="TDS Management" description="Tax deducted at source handling" [services]="[]"></app-service-card>
          <app-service-card icon="🎯" title="Tax Planning" description="Strategic tax optimization" [services]="[]"></app-service-card>
          <app-service-card icon="✓" title="Audit Services" description="Financial and tax audit" [services]="[]"></app-service-card>
        </div>
      </div>
    </section>
    <section class="py-16 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">Why Choose Us?</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">👨‍💼</div>
            <h3 class="font-bold text-lg mb-2">Expert CA Team</h3>
            <p class="text-gray-600">Certified and experienced professionals</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">⚡</div>
            <h3 class="font-bold text-lg mb-2">Quick Turnaround</h3>
            <p class="text-gray-600">Fast processing and filing</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">💼</div>
            <h3 class="font-bold text-lg mb-2">Complete Solutions</h3>
            <p class="text-gray-600">End-to-end compliance support</p>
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
export class TaxFilingComponent {
  faqs: FAQItem[] = [
    { question: 'What documents do I need to provide?', answer: 'PAN, Aadhaar, income proof, investment documents, and other relevant papers.' },
    { question: 'What is the deadline for ITR filing?', answer: 'Typically July 31st for individuals, extensions available.' },
    { question: 'Can I file amended returns?', answer: 'Yes, amended returns can be filed within the prescribed period.' },
    { question: 'Do you provide e-filing?', answer: 'Yes, all returns are filed electronically with ITR-V verification.' },
    { question: 'What if I get a tax notice?', answer: 'We provide complete representation and support for tax notices.' }
  ];
}
