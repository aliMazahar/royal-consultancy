import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { ContactService } from '../../core/services/contact.service';
import { Service } from '../../shared/models/contact.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroComponent, ServiceCardComponent, CTABannerComponent],
  template: `
    <app-hero
      title="Welcome to Royal Consultancy"
      subtitle="Your trusted partner for professional consulting services across multiple domains"
      ctaText="Explore Services">
    </app-hero>

    <section class="py-20 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold text-center mb-4 text-primary-800">Our Services</h2>
        <p class="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          We provide expert consulting and support services across various industries
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <app-service-card
            *ngFor="let service of services"
            [icon]="getIcon(service.id)"
            [title]="service.name"
            [description]="service.description"
            [services]="service.services.slice(0, 3)"
            [link]="'/' + service.id">
          </app-service-card>
        </div>
      </div>
    </section>

    <section class="py-20 px-4 bg-surface">
      <div class="container">
        <h2 class="text-3xl font-bold text-center mb-12 text-primary-800">Why Choose Us?</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-5xl mb-4">🏆</div>
            <h3 class="text-xl font-bold mb-2">Expert Team</h3>
            <p class="text-gray-600">Years of experience across multiple domains</p>
          </div>
          <div class="text-center">
            <div class="text-5xl mb-4">💼</div>
            <h3 class="text-xl font-bold mb-2">Professional Service</h3>
            <p class="text-gray-600">Customized solutions for your business needs</p>
          </div>
          <div class="text-center">
            <div class="text-5xl mb-4">✓</div>
            <h3 class="text-xl font-bold mb-2">Proven Track Record</h3>
            <p class="text-gray-600">Trusted by hundreds of satisfied clients</p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 px-4">
      <div class="container">
        <h2 class="text-3xl font-bold text-center mb-12 text-primary-800">Client Testimonials</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-surface p-6 rounded-lg">
            <div class="flex gap-1 mb-4">★★★★★</div>
            <p class="text-gray-700 mb-4">"Excellent service and professional team. Highly recommended for all your consulting needs."</p>
            <p class="font-bold">- Rajesh Kumar, CEO</p>
          </div>
          <div class="bg-surface p-6 rounded-lg">
            <div class="flex gap-1 mb-4">★★★★★</div>
            <p class="text-gray-700 mb-4">"They understood our requirements perfectly and delivered results beyond expectations."</p>
            <p class="font-bold">- Priya Sharma, Manager</p>
          </div>
          <div class="bg-surface p-6 rounded-lg">
            <div class="flex gap-1 mb-4">★★★★★</div>
            <p class="text-gray-700 mb-4">"Professional, reliable, and results-oriented. A true partner for business growth."</p>
            <p class="font-bold">- Amit Singh, Director</p>
          </div>
        </div>
      </div>
    </section>

    <app-cta-banner></app-cta-banner>
  `,
  styles: []
})
export class HomeComponent implements OnInit {
  services: Service[] = [];

  constructor(private contactService: ContactService) {}

  ngOnInit() {
    this.contactService.getServices().subscribe(data => {
      this.services = data;
    });
  }

  getIcon(serviceId: string): string {
    const icons: { [key: string]: string } = {
      logistics: '🚚',
      education: '📚',
      trainings: '🎓',
      catering: '🍽️',
      construction: '🏗️',
      'hr-recruitment': '👥',
      'tax-filing': '📊',
      'real-estate': '🏠',
    };
    return icons[serviceId] || '📋';
  }
}
