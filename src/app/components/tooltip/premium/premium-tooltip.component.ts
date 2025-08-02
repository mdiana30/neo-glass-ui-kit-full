import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-premium-tooltip',
  templateUrl: './premium-tooltip.component.html',
  styleUrls: ['./premium-tooltip.component.scss'],
})
export class PremiumTooltipComponent {
  @Input() text: string = '';
  @Input() position: 'top' | 'bottom' | 'left' | 'right' = 'top';
  @Input() theme: 'dark' | 'light' = 'light';

  visible = false;
}
