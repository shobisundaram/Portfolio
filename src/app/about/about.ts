import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [
    CommonModule
  ],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  experienceYears = 3;
  stack = ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Firebase','Firestore Database', 'TypeScript','GitHub','N8n'];
}
