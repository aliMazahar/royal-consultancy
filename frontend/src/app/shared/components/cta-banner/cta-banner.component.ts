import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="bg-gradient-to-r from-primary-800 to-primary-700 py-16 px-4">
      <div class="container text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
        <p class="text-lg text-gray-100 mb-8 max-w-2xl mx-auto">
          Contact us today to discuss your business needs and get a customized solution
        </p>
        <div class="flex gap-4 justify-center flex-wrap">
          <a routerLink="/contact"
            class="px-8 py-3 bg-accent-gold text-primary-800 font-semibold rounded-lg hover:bg-opacity-90 transition">
            Contact Us Today
          </a>
          <a href="tel:+919876543210"
            class="px-8 py-3 bg-white bg-opacity-20 text-white font-semibold rounded-lg hover:bg-opacity-30 transition border border-white">
            Call Us
          </a>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CTABannerComponent {}
