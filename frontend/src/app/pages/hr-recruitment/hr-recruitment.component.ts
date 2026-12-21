import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { FAQComponent, FAQItem } from '../../shared/components/faq/faq.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-hr-recruitment',
  standalone: true,
  imports: [CommonModule, HeroComponent, ServiceCardComponent, FAQComponent, CTABannerComponent],
  template: `
    <app-hero title="HR & Recruitment Support" subtitle="Complete human resources and staffing solutions" ctaText="Hire Now"></app-hero>
    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-6 text-primary-800">Our HR Services</h2>
        <p class="text-lg text-gray-700 mb-12">We provide comprehensive HR and recruitment services to build and manage high-performing teams.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <app-service-card icon="👥" title="Staffing Solutions" description="Recruitment for all job levels" [services]="[]"></app-service-card>
          <app-service-card icon="🎯" title="Executive Search" description="Senior management placement" [services]="[]"></app-service-card>
          <app-service-card icon="💰" title="Payroll Management" description="Complete payroll processing" [services]="[]"></app-service-card>
          <app-service-card icon="📊" title="HR Consulting" description="Strategic HR advisory services" [services]="[]"></app-service-card>
          <app-service-card icon="🌐" title="Visa Assistance" description="International relocation support" [services]="[]"></app-service-card>
          <app-service-card icon="📋" title="Employee Training" description="Skill development programs" [services]="[]"></app-service-card>
        </div>
      </div>
    </section>
    <section class="py-16 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">Our Recruitment Process</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">1</div>
            <h3 class="font-bold text-lg mb-2">Job Analysis</h3>
            <p class="text-gray-600">Understand your requirements</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">2</div>
            <h3 class="font-bold text-lg mb-2">Screening</h3>
            <p class="text-gray-600">Identify qualified candidates</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">3</div>
            <h3 class="font-bold text-lg mb-2">Placement</h3>
            <p class="text-gray-600">Final selection and onboarding</p>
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
export class HrRecruitmentComponent {
  faqs: FAQItem[] = [
    { question: 'How long does recruitment typically take?', answer: 'Usually 2-4 weeks from job posting to final selection.' },
    { question: 'Do you provide replacement guarantee?', answer: 'Yes, 90-day replacement guarantee if candidate leaves.' },
    { question: 'What is your success rate?', answer: 'We have 95%+ placement success with high retention rates.' },
    { question: 'Can you handle international recruitment?', answer: 'Yes, we have global networks for international talent.' },
    { question: 'What is your fee structure?', answer: 'Competitive 15-25% fee based on CTC, payment on successful placement.' }
  ];
}
