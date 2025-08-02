import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PremiumTooltipComponent } from './premium/premium-tooltip.component';

@NgModule({
  declarations: [PremiumTooltipComponent],
  imports: [CommonModule],
  exports: [PremiumTooltipComponent]
})
export class TooltipModule {}