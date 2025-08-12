import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="fixed left-0 top-0 z-40 h-screen transition-transform duration-300 ease-in-out bg-white border-r border-gray-200 shadow-lg"
           [class.w-64]="isOpen"
           [class.w-0]="!isOpen"
           [class.overflow-hidden]="!isOpen">
      <div class="h-full px-3 py-4 overflow-y-auto">
        <!-- Logo -->
        <div class="flex items-center mb-8 px-3 pt-16">
          <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-sm">A</span>
          </div>
          <span class="ml-3 text-xl font-bold text-gray-800">App Name</span>
        </div>
        
        <!-- Navigation -->
        <nav class="space-y-2">
          <a *ngFor="let item of menuItems"
             [routerLink]="item.path"
             routerLinkActive="bg-primary-50 text-primary-700 border-r-2 border-primary-700"
             class="flex items-center px-3 py-2.5 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors group">
            <svg class="w-5 h-5 mr-3" [innerHTML]="item.icon"></svg>
            <span class="font-medium">{{ item.label }}</span>
          </a>
        </nav>
        
        <!-- Bottom Section -->
        <div class="absolute bottom-4 left-3 right-3">
          <div class="bg-primary-50 rounded-lg p-4">
            <div class="flex items-center">
              <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div class="ml-3">
                <p class="text-sm font-medium text-primary-800">Need Help?</p>
                <p class="text-xs text-primary-600">Contact support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  `
})
export class SidenavComponent {
  @Input() isOpen = true;

  menuItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2zM3 7l9-4 9 4M5 10v10"></path>`
    },
    {
      label: 'Users',
      path: '/users',
      icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>`
    },
    {
      label: 'Settings',
      path: '/settings',
      icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>`
    },
    {
      label: 'Profile',
      path: '/profile',
      icon: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>`
    }
  ];
}