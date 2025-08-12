import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-white border-t border-gray-200 mt-auto transition-all duration-300 ease-in-out">
      <div class="px-6 py-4">
        <div class="flex justify-between items-center">
          <p class="text-sm text-gray-600">
            © 2024 Your Company. All rights reserved.
          </p>
          <div class="flex space-x-6">
            <a href="#" class="text-sm text-gray-600 hover:text-primary-600">Privacy Policy</a>
            <a href="#" class="text-sm text-gray-600 hover:text-primary-600">Terms of Service</a>
            <a href="#" class="text-sm text-gray-600 hover:text-primary-600">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}