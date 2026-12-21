import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule],
  template: `
    <footer class="bg-primary-800 text-white py-12">
      <div class="container grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <h3 class="text-xl font-bold mb-4">Royal Consultancy</h3>
          <p class="text-gray-300">Your trusted partner for professional consulting services.</p>
        </div>

        <div>
          <h4 class="font-bold mb-4">Services</h4>
          <ul class="space-y-2 text-gray-300">
            <li><a routerLink="/logistics" class="hover:text-accent-gold">Logistics</a></li>
            <li><a routerLink="/education" class="hover:text-accent-gold">Education</a></li>
            <li><a routerLink="/trainings" class="hover:text-accent-gold">Trainings</a></li>
            <li><a routerLink="/catering" class="hover:text-accent-gold">Catering</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-bold mb-4">More Services</h4>
          <ul class="space-y-2 text-gray-300">
            <li><a routerLink="/construction" class="hover:text-accent-gold">Construction</a></li>
            <li><a routerLink="/hr-recruitment" class="hover:text-accent-gold">HR & Recruitment</a></li>
            <li><a routerLink="/tax-filing" class="hover:text-accent-gold">Tax Filing</a></li>
            <li><a routerLink="/real-estate" class="hover:text-accent-gold">Real Estate</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-bold mb-4">Contact & Social</h4>
          <ul class="space-y-2 text-gray-300">
            <li>📞 <a href="tel:+919876543210" class="hover:text-accent-gold">+91 9876 543 210</a></li>
            <li>✉️ <a href="mailto:info@royalconsultancy.com" class="hover:text-accent-gold">info@royalconsultancy.com</a></li>
            <li>
              <div class="flex gap-4 mt-2">
                <a href="https://facebook.com" class="hover:text-accent-gold">f</a>
                <a href="https://twitter.com" class="hover:text-accent-gold">𝕏</a>
                <a href="https://linkedin.com" class="hover:text-accent-gold">in</a>
                <a href="https://whatsapp.com" class="hover:text-accent-gold">W</a>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-primary-700 pt-8 text-center text-gray-400">
        <p>&copy; 2024 Royal Consultancy. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: []
})
export class FooterComponent {}
