import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent {
  faqs = [
    {
      question: 'What is NeoGlass UI Kit?',
      answer: 'NeoGlass is a premium Angular UI Kit featuring a modern glassmorphic aesthetic, responsive components, and full dark/light mode support.',
      open: false
    },
    {
      question: 'Can I use this for client projects?',
      answer: 'Yes, with a valid license, you can use it for both personal and commercial client work.',
      open: false
    },
    {
      question: 'Does it support dark mode?',
      answer: 'Absolutely. All components are designed to adapt instantly to dark/light theme switching.',
      open: false
    },
    {
      question: 'Is this built with Angular?',
      answer: 'Yes, the entire kit is built with Angular and SCSS, ensuring easy integration into modern apps.',
      open: false
    }
  ];

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
