import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
  standalone: true,
  imports: [FormsModule,CommonModule,]
})
export class SettingsComponent {
  // Current selected category
  selectedCategory = {
    key: 'general',
    label: 'General Settings'
  };

  // Dummy site settings data
  siteSettings = {
    siteName: 'My Awesome Site',
    emailNotifications: 'enabled',
    maintenanceMode: false,
    timezone: 'UTC',
    defaultLanguage: 'en'
  };

  // Dummy user account data
  userProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    joinedDate: '2023-01-15',
    lastLogin: '2023-10-28T14:30:00Z',
    avatar: 'https://example.com/avatars/john-doe.jpg',
    twoFactorEnabled: true,
    notificationPreferences: {
      email: true,
      push: false,
      sms: true
    }
  };

  // Available categories for settings
  categories = [
    { key: 'general', label: 'General' },
    { key: 'account', label: 'Account' },
    { key: 'privacy', label: 'Privacy' },
    { key: 'notifications', label: 'Notifications' },
    { key: 'billing', label: 'Billing' },
    { key: 'integrations', label: 'Integrations' }
  ];

  // Method to change the selected category
  selectCategory(category: any) {
    this.selectedCategory = category;
  }

  // Dummy save method
  saveSettings() {
    console.log('Settings saved:', this.siteSettings);
    // In a real app, you would call an API here
  }

  // Dummy update profile method
  updateProfile() {
    console.log('Profile updated:', this.userProfile);
    // In a real app, you would call an API here
  }
}