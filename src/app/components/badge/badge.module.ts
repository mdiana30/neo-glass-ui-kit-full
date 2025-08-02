import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BadgeComponent } from './basic/badge.component';
import { PremiumBadgeComponent } from './premium/premium-badge.component';

@NgModule({
  declarations: [BadgeComponent, PremiumBadgeComponent],
  imports: [CommonModule],
  exports: [BadgeComponent, PremiumBadgeComponent]
})
export class BadgeModule { }