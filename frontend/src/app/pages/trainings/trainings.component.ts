import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { FAQComponent, FAQItem } from '../../shared/components/faq/faq.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-trainings',
  standalone: true,
  imports: [CommonModule, HeroComponent, ServiceCardComponent, FAQComponent, CTABannerComponent],
  template: `
    <app-hero title="Trainings & Certification" subtitle="Industry-recognized professional development programs" ctaText="Enroll"></app-hero>
    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-6 text-primary-800">Professional Training Programs</h2>
        <p class="text-lg text-gray-700 mb-12">Upskill your team with our comprehensive training and certification programs designed by industry experts.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <app-service-card icon="☁️" title="Cloud Certifications" description="AWS, Azure, GCP training & exams" [services]="[]"></app-service-card>
          <app-service-card icon="🔒" title="Security Training" description="CCNA, Cybersecurity certification" [services]="[]"></app-service-card>
          <app-service-card icon="📈" title="Project Management" description="PMP, PRINCE2 certification" [services]="[]"></app-service-card>
          <app-service-card icon="⚙️" title="Six Sigma" description="Lean Six Sigma Green & Black Belt" [services]="[]"></app-service-card>
          <app-service-card icon="🗣️" title="Soft Skills" description="Communication & leadership training" [services]="[]"></app-service-card>
          <app-service-card icon="🌐" title="Language Training" description="English, Spanish, German courses" [services]="[]"></app-service-card>
        </div>
      </div>
    </section>
    <section class="py-16 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">Why Our Training?</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">100%</div>
            <h3 class="font-bold text-lg mb-2">Pass Rate</h3>
            <p class="text-gray-600">High success rate in certifications</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">👨‍🏫</div>
            <h3 class="font-bold text-lg mb-2">Expert Instructors</h3>
            <p class="text-gray-600">Industry professionals with 10+ years</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">💼</div>
            <h3 class="font-bold text-lg mb-2">Job Support</h3>
            <p class="text-gray-600">Career guidance and placement support</p>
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
export class TrainingsComponent {
  faqs: FAQItem[] = [
    { question: 'How long are the courses?', answer: 'Courses range from 4 weeks to 12 weeks depending on complexity.' },
    { question: 'Is there an exam?', answer: 'Yes, all courses include official certification exams.' },
    { question: 'What if I fail the exam?', answer: 'We offer unlimited retakes with our study support.' },
    { question: 'Are there online options?', answer: 'Yes, all courses available in online and classroom formats.' },
    { question: 'Is job placement guaranteed?', answer: 'We offer job support and interview preparation. Placement depends on your performance.' }
  ];
}
