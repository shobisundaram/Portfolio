import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [
    CommonModule
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
projects = [
    {
      name: 'AprilAI',
      role: 'MEAN Stack Developer',
      period: 'Apr 2025 – Present',
      description: `Developed scalable web applications integrating Angular (frontend), Node.js/Express (backend),
      and Firebase (database). Built AI-powered legal automation, document signing, and chatbots using N8n webhooks.`,
      tech: ['Angular 19', 'Node.js', 'Express.js', 'Firebase', 'Tailwind CSS'],
      url: 'https://aprilai-preprod.web.app/'
    },
    {
      name: 'Rhythmon',
      role: 'Angular Developer',
      period: '2024',
      description: `Designed and developed a music streaming platform with Angular, Firebase, and Node.js.
      Implemented audio/video streaming, chat, and social authentication.`,
      tech: ['Angular 18', 'RxJS', 'Node.js', 'Firebase','Tailwind CSS'],
      url: 'https://github.com/shobisundaram/rhythmon'
    },
    {
      name: 'Rebustar',
      role: 'Angular Developer',
      period: '2022 – 2025',
      description: `Built and customized an Uber-like ride-hailing application with Angular and Node.js for multiple clients.
      Added real-time tracking, booking, and payment gateway integrations.`,
      tech: ['Angular 14', 'Node.js', 'Express.js', 'MongoDB'],
      url: 'https://rebustar.abservetechdemo.com/'
    }
  ];
}
