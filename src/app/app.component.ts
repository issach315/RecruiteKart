import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { SidenavComponent } from './components/sidenav/sidenav.component';
import { FooterComponent } from './components/footer/footer.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    SidenavComponent,
    FooterComponent,
    FormsModule,
  ],
  template: `
    <div class="min-h-screen flex flex-col bg-gray-50">
      <!-- Header -->
      <app-header (menuToggle)="toggleSidenav()"></app-header>

      <div class="flex flex-1">
        <!-- Sidenav -->
        <app-sidenav [isOpen]="sidenavOpen"></app-sidenav>

        <!-- Main Content -->
        <main
          class="flex-1 transition-all duration-300 ease-in-out"
          [class.ml-64]="sidenavOpen"
          [class.ml-0]="!sidenavOpen"
        >
          <div class="p-6 pt-20">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>

      <!-- Footer -->
      <app-footer [class.ml-64]="sidenavOpen"></app-footer>
    </div>
  `,
})
export class AppComponent {
  sidenavOpen = true;

  toggleSidenav() {
    this.sidenavOpen = !this.sidenavOpen;
  }
}
