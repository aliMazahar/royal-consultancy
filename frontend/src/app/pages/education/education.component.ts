import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { FAQComponent, FAQItem } from '../../shared/components/faq/faq.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, HeroComponent, ServiceCardComponent, FAQComponent, CTABannerComponent],
  template: `
    <app-hero
      title="Education & Tuition Support"
      subtitle="Comprehensive educational services and tutoring programs"
      ctaText="Enroll Now">
    </app-hero>

    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-6 text-primary-800">Our Educational Programs</h2>
        <p class="text-lg text-gray-700 mb-12">
          We provide quality education support across K-12, test preparation, and skill development. Our experienced tutors use personalized teaching methods to help students excel academically.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <app-service-card icon="📚" title="K-12 Tutoring" description="Subject-wise tutoring for all grades" [services]="[]"></app-service-card>
          <app-service-card icon="🎯" title="Test Preparation" description="IELTS, SAT, NEET preparation courses" [services]="[]"></app-service-card>
          <app-service-card icon="🏠" title="Home Tutoring" description="One-on-one home tutoring sessions" [services]="[]"></app-service-card>
          <app-service-card icon="💻" title="Online Classes" description="Live interactive online learning" [services]="[]"></app-service-card>
          <app-service-card icon="🎓" title="Academic Coaching" description="Career guidance and counseling" [services]="[]"></app-service-card>
          <app-service-card icon="📖" title="Study Material" description="Comprehensive study guides and notes" [services]="[]"></app-service-card>
        </div>
      </div>
    </section>

    <section class="py-16 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">Our Teaching Approach</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">👨‍🏫</div>
            <h3 class="font-bold text-lg mb-2">Expert Tutors</h3>
            <p class="text-gray-600">Qualified and experienced educators</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">📊</div>
            <h3 class="font-bold text-lg mb-2">Progress Tracking</h3>
            <p class="text-gray-600">Regular assessments and performance reports</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">🎯</div>
            <h3 class="font-bold text-lg mb-2">Personalized Plan</h3>
            <p class="text-gray-600">Customized learning plans for each student</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">Frequently Asked Questions</h2>
        <app-faq [faqs]="faqs"></app-faq>
      </div>
    </section>

    <app-cta-banner></app-cta-banner>
  `,
  styles: []
})
export class EducationComponent {
  faqs: FAQItem[] = [
    {
      question: 'What is your student-to-tutor ratio?',
      answer: 'We maintain a 1:1 or small group ratio to ensure personalized attention.'
    },
    {
      question: 'Do you offer online tutoring?',
      answer: 'Yes, we offer flexible online and in-person tutoring options.'
    },
    {
      question: 'What subjects do you cover?',
      answer: 'We cover Math, Science, English, Social Studies, and entrance exam preparations.'
    },
    {
      question: 'How long are the tutoring sessions?',
      answer: 'Sessions are typically 1-2 hours, flexible based on student needs.'
    },
    {
      question: 'What is your success rate?',
      answer: 'Our students show 85%+ improvement in academic performance within 3 months.'
    }
  ];
}
