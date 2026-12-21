import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { FAQComponent, FAQItem } from '../../shared/components/faq/faq.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-catering',
  standalone: true,
  imports: [CommonModule, HeroComponent, ServiceCardComponent, FAQComponent, CTABannerComponent],
  template: `
    <app-hero title="Food Catering Assistance" subtitle="Professional catering for all your events" ctaText="Book Now"></app-hero>
    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-6 text-primary-800">Our Catering Services</h2>
        <p class="text-lg text-gray-700 mb-12">From corporate events to weddings, we deliver exceptional catering with gourmet cuisine prepared by experienced chefs.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <app-service-card icon="🏢" title="Corporate Catering" description="Events, meetings, and conferences" [services]="[]"></app-service-card>
          <app-service-card icon="💒" title="Wedding Catering" description="Customized menus for your big day" [services]="[]"></app-service-card>
          <app-service-card icon="🍽️" title="Buffet Services" description="Complete buffet setup and service" [services]="[]"></app-service-card>
          <app-service-card icon="🥗" title="Dietary Menus" description="Vegan, keto, allergenic-free options" [services]="[]"></app-service-card>
          <app-service-card icon="🎂" title="Special Events" description="Birthdays, anniversaries, celebrations" [services]="[]"></app-service-card>
          <app-service-card icon="📋" title="Menu Planning" description="Expert guidance on food selection" [services]="[]"></app-service-card>
        </div>
      </div>
    </section>
    <section class="py-16 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">Our Catering Process</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">1</div>
            <h3 class="font-bold text-lg mb-2">Consultation</h3>
            <p class="text-gray-600">Discuss event details and food preferences</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">2</div>
            <h3 class="font-bold text-lg mb-2">Menu Design</h3>
            <p class="text-gray-600">Customize menu matching your budget</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">3</div>
            <h3 class="font-bold text-lg mb-2">Execution</h3>
            <p class="text-gray-600">Professional setup and service on the day</p>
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
export class CateringComponent {
  faqs: FAQItem[] = [
    { question: 'What is the minimum number of guests?', answer: 'Minimum 50 guests. Special arrangements possible for smaller events.' },
    { question: 'Do you accommodate dietary restrictions?', answer: 'Yes, we handle vegan, vegetarian, gluten-free, and allergy-specific meals.' },
    { question: 'What cuisines do you offer?', answer: 'Indian, Continental, Asian, and fusion cuisines prepared by our expert chefs.' },
    { question: 'Is serving staff included?', answer: 'Yes, professional serving staff and table management included.' },
    { question: 'What is the advance notice needed?', answer: 'We require minimum 2 weeks notice for event planning and customization.' }
  ];
}
