import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './layout/sidebar/sidebar';
import { CommonModule } from '@angular/common';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Projects } from './projects/projects';

@Component({
  selector: 'app-root',
  imports: [
    Sidebar,
    CommonModule,
    Home,
    About,
    Contact,
    Projects
    ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-portfolio');
    // track viewport width to automatically show/hide sidebar on resize
  viewportWidth = window.innerWidth;
  sidebarVisible = true;

  @HostListener('window:resize', ['$event'])
  onResize(e: Event) {
    this.viewportWidth = window.innerWidth;
    if (this.viewportWidth <= 900) {
      this.sidebarVisible = false;
    } else {
      this.sidebarVisible = true;
    }
  }

  ngOnInit() {
    if (this.viewportWidth <= 900) {
      this.sidebarVisible = false;
    }
  }

  toggleSidebar(value?: boolean) {
    if (typeof value === 'boolean') {
      this.sidebarVisible = value;
      return;
    }
    this.sidebarVisible = !this.sidebarVisible;
  }
}
