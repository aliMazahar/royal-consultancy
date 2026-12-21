import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HeroComponent } from '../../shared/components/hero/hero.component';
import { CTABannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { ContactService } from '../../core/services/contact.service';
import { Service } from '../../shared/models/contact.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeroComponent, CTABannerComponent],
  template: `
    <app-hero
      title="Get In Touch"
      subtitle="Have questions? We'd love to help. Contact us today.">
    </app-hero>

    <section class="py-16 px-4">
      <div class="container grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="text-center">
          <div class="text-5xl mb-4">📞</div>
          <h3 class="font-bold text-lg mb-2">Phone</h3>
          <a href="tel:+919876543210" class="text-primary-800 hover:text-accent-gold">
            +91 9876 543 210
          </a>
        </div>
        <div class="text-center">
          <div class="text-5xl mb-4">✉️</div>
          <h3 class="font-bold text-lg mb-2">Email</h3>
          <a href="mailto:info@royalconsultancy.com" class="text-primary-800 hover:text-accent-gold">
            info@royalconsultancy.com
          </a>
        </div>
        <div class="text-center">
          <div class="text-5xl mb-4">💬</div>
          <h3 class="font-bold text-lg mb-2">WhatsApp</h3>
          <a href="https://wa.me/919876543210" class="text-primary-800 hover:text-accent-gold" target="_blank">
            Chat with us
          </a>
        </div>
      </div>
    </section>

    <section class="py-16 px-4 bg-surface">
      <div class="container grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 class="text-3xl font-bold mb-6 text-primary-800">Send Us a Message</h2>
          <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-6">
            <div>
              <label class="block font-semibold mb-2">Name</label>
              <input
                type="text"
                formControlName="name"
                class="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary-800 focus:outline-none"
                placeholder="Your name">
              <span *ngIf="contactForm.get('name')?.touched && contactForm.get('name')?.invalid"
                class="text-red-500 text-sm">Name is required</span>
            </div>

            <div>
              <label class="block font-semibold mb-2">Email</label>
              <input
                type="email"
                formControlName="email"
                class="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary-800 focus:outline-none"
                placeholder="your@email.com">
              <span *ngIf="contactForm.get('email')?.touched && contactForm.get('email')?.invalid"
                class="text-red-500 text-sm">Valid email is required</span>
            </div>

            <div>
              <label class="block font-semibold mb-2">Phone</label>
              <input
                type="tel"
                formControlName="phone"
                class="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary-800 focus:outline-none"
                placeholder="+91 9876543210">
              <span *ngIf="contactForm.get('phone')?.touched && contactForm.get('phone')?.invalid"
                class="text-red-500 text-sm">Valid phone is required</span>
            </div>

            <div>
              <label class="block font-semibold mb-2">Service</label>
              <select
                formControlName="service"
                class="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary-800 focus:outline-none">
                <option value="">Select a service</option>
                <option *ngFor="let service of services" [value]="service.name">
                  {{ service.name }}
                </option>
              </select>
              <span *ngIf="contactForm.get('service')?.touched && contactForm.get('service')?.invalid"
                class="text-red-500 text-sm">Service is required</span>
            </div>

            <div>
              <label class="block font-semibold mb-2">Subject</label>
              <input
                type="text"
                formControlName="subject"
                class="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary-800 focus:outline-none"
                placeholder="Subject of your enquiry">
              <span *ngIf="contactForm.get('subject')?.touched && contactForm.get('subject')?.invalid"
                class="text-red-500 text-sm">Subject is required</span>
            </div>

            <div>
              <label class="block font-semibold mb-2">Message</label>
              <textarea
                formControlName="message"
                class="w-full px-4 py-2 border border-gray-300 rounded focus:border-primary-800 focus:outline-none"
                placeholder="Tell us more about your enquiry"
                rows="5"></textarea>
              <span *ngIf="contactForm.get('message')?.touched && contactForm.get('message')?.invalid"
                class="text-red-500 text-sm">Message is required</span>
            </div>

            <button
              type="submit"
              [disabled]="!contactForm.valid || isSubmitting()"
              class="w-full px-6 py-3 bg-primary-800 text-white font-semibold rounded hover:bg-primary-700 disabled:bg-gray-400 transition">
              {{ isSubmitting() ? 'Sending...' : 'Send Message' }}
            </button>

            <div *ngIf="successMessage()" class="p-4 bg-green-100 text-green-700 rounded">
              {{ successMessage() }}
            </div>
            <div *ngIf="errorMessage()" class="p-4 bg-red-100 text-red-700 rounded">
              {{ errorMessage() }}
            </div>
          </form>
        </div>

        <div>
          <h2 class="text-3xl font-bold mb-6 text-primary-800">Office Location</h2>
          <div class="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 class="font-bold text-lg mb-4">Head Office</h3>
            <p class="text-gray-700 mb-4">
              123 Business Park<br>
              New Delhi - 110001<br>
              India
            </p>
            <h3 class="font-bold text-lg mb-4">Working Hours</h3>
            <p class="text-gray-700">
              Monday - Friday: 9:00 AM - 6:00 PM<br>
              Saturday: 10:00 AM - 4:00 PM<br>
              Sunday: Closed
            </p>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-md">
            <h3 class="font-bold text-lg mb-4">Follow Us</h3>
            <div class="flex gap-4">
              <a href="https://facebook.com" target="_blank" class="text-primary-800 hover:text-accent-gold text-2xl">f</a>
              <a href="https://twitter.com" target="_blank" class="text-primary-800 hover:text-accent-gold text-2xl">𝕏</a>
              <a href="https://linkedin.com" target="_blank" class="text-primary-800 hover:text-accent-gold text-2xl">in</a>
              <a href="https://instagram.com" target="_blank" class="text-primary-800 hover:text-accent-gold text-2xl">📷</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <app-cta-banner></app-cta-banner>
  `,
  styles: []
})
export class ContactComponent implements OnInit {
  contactForm: FormGroup;
  services: Service[] = [];
  isSubmitting = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{7,20}$/)]],
      service: ['', Validators.required],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit() {
    this.contactService.getServices().subscribe(data => {
      this.services = data;
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) return;

    this.isSubmitting.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');

    this.contactService.submitEnquiry(this.contactForm.value).subscribe({
      next: () => {
        this.successMessage.set('Thank you! Your enquiry has been sent successfully. We will contact you soon.');
        this.contactForm.reset();
        this.isSubmitting.set(false);
        setTimeout(() => this.successMessage.set(''), 5000);
      },
      error: (error) => {
        console.error('Error:', error);
        this.errorMessage.set('Error sending your enquiry. Please try again later.');
        this.isSubmitting.set(false);
      }
    });
  }
}
