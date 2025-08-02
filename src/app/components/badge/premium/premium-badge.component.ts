import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-premium-badge',
  templateUrl: './premium-badge.component.html',
  styleUrls: ['./premium-badge.component.scss']
})
export class PremiumBadgeComponent {
  @Input() content: string = '';
  @Input() type: 'info' | 'success' | 'warning' | 'error' = 'info';
  @Input() variant: 'inline' | 'absolute' | 'pulse' = 'inline';
}
