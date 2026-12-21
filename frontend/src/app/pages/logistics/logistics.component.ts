import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { FAQComponent, FAQItem } from '../../shared/components/faq/faq.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';

@Component({
  selector: 'app-logistics',
  standalone: true,
  imports: [CommonModule, HeroComponent, ServiceCardComponent, FAQComponent, CTABannerComponent],
  template: `
    <app-hero
      title="Logistics Support"
      subtitle="End-to-end logistics management and supply chain solutions"
      ctaText="Get Quote">
    </app-hero>

    <section class="py-16 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold mb-6 text-primary-800">Our Logistics Services</h2>
        <p class="text-lg text-gray-700 mb-12">
          We provide comprehensive logistics and supply chain management solutions tailored to your business needs. From freight forwarding to last-mile delivery, we ensure timely and cost-effective transportation of your goods.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <app-service-card icon="🚚" title="Freight Forwarding" description="Domestic and international freight services" [services]="[]"></app-service-card>
          <app-service-card icon="📦" title="Warehousing & Storage" description="Secure storage with climate control" [services]="[]"></app-service-card>
          <app-service-card icon="🛂" title="Custom Clearance" description="Expert customs documentation and clearance" [services]="[]"></app-service-card>
          <app-service-card icon="🚛" title="Last-Mile Delivery" description="Quick and reliable final delivery" [services]="[]"></app-service-card>
          <app-service-card icon="🔗" title="Supply Chain Management" description="Integrated supply chain solutions" [services]="[]"></app-service-card>
          <app-service-card icon="📍" title="Tracking & Monitoring" description="Real-time shipment tracking" [services]="[]"></app-service-card>
        </div>
      </div>
    </section>

    <section class="py-16 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold mb-12 text-primary-800">How It Works</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">1</div>
            <h3 class="font-bold text-lg mb-2">Consignment</h3>
            <p class="text-gray-600">Submit your shipment details and requirements</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">2</div>
            <h3 class="font-bold text-lg mb-2">Processing</h3>
            <p class="text-gray-600">We handle documentation and logistics planning</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold text-accent-gold mb-4">3</div>
            <h3 class="font-bold text-lg mb-2">Delivery</h3>
            <p class="text-gray-600">Track and receive your shipment on time</p>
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
export class LogisticsComponent {
  faqs: FAQItem[] = [
    {
      question: 'What types of cargo do you handle?',
      answer: 'We handle general cargo, hazardous materials, perishables, and oversized goods with specialized handling.'
    },
    {
      question: 'Do you provide international shipping?',
      answer: 'Yes, we provide comprehensive international shipping with customs clearance support.'
    },
    {
      question: 'What are your delivery timeframes?',
      answer: 'Domestic: 2-7 days, International: 7-30 days depending on destination and cargo type.'
    },
    {
      question: 'Do you offer tracking services?',
      answer: 'Yes, real-time tracking is available for all shipments with regular updates.'
    },
    {
      question: 'What about insurance coverage?',
      answer: 'We offer comprehensive cargo insurance options to protect your shipments.'
    }
  ];
}
