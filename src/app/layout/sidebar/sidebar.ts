import { CommonModule } from '@angular/common';
import { Component, HostListener, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css'],
})
export class Sidebar implements OnInit {
  @Input() visible = true;
  screenWidth = window.innerWidth;
  currentSection = 'home';
  sections = ['home', 'about', 'projects', 'contact'];

  burgerActive = false; // track burger state

  ngOnInit() {
    this.onScroll(); 
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  @HostListener('window:scroll', [])
  onScroll() {
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
    for (let sectionId of this.sections) {
      const section = document.getElementById(sectionId);
      if (section) {
        const offsetTop = section.offsetTop;
        const offsetHeight = section.offsetHeight;
        if (scrollPos >= offsetTop - 50 && scrollPos < offsetTop + offsetHeight - 50) {
          this.currentSection = sectionId;
        }
      }
    }
  }

  toggleSidebar() {
    this.burgerActive = !this.burgerActive;
    this.visible = this.burgerActive;
  }

  closeOverlay() {
    if (this.screenWidth <= 900) {
      this.visible = false;
      this.burgerActive = false;
    }
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      this.closeOverlay();
    }
  }

  scrollToContact() {
    this.scrollToSection('contact');
  }
}

