import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-premium-button',
  templateUrl: './premium-button.component.html',
  styleUrls: ['./premium-button.component.scss']
})
export class PremiumButtonComponent {
  @Input() label: string = 'Button';
  @Input() type: 'glass' | 'neumorphic' | 'gradient' | 'soft' | 'glow' = 'glass';
  @Input() disabled: boolean = false;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
}
