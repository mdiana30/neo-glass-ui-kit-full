import { Component } from '@angular/core';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.scss']
})
export class FeaturesComponent {
  features = [
    {
      title: 'Modular Components',
      description: 'Fully reusable and customizable Angular components designed for scalability.',
      icon: '🧩'
    },
    {
      title: 'Dark & Light Themes',
      description: 'Switch between themes instantly while maintaining visual consistency.',
      icon: '🌓'
    },
    {
      title: 'Clean SCSS Tokens',
      description: 'Organized design system with variables for spacing, typography, and effects.',
      icon: '🎨'
    },
    {
      title: 'Production Ready',
      description: 'Built with performance, responsiveness, and accessibility in mind.',
      icon: '🚀'
    }
  ];
}
