import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from './basic/card.component';
import { PremiumCardBorderComponent } from './premium-card-border/premium-card-border.component';
import { PremiumCardFlipComponent } from './premium-card-flip/premium-card-flip.component';
import { PremiumCardGlassComponent } from './premium-card-glass/premium-card-glass.component';
import { PremiumCardGradientComponent } from './premium-card-gradient/premium-card-gradient.component';
import { ButtonModule } from '../button/button.module';

@NgModule({
  declarations: [
    CardComponent,
    PremiumCardBorderComponent,
    PremiumCardFlipComponent,
    PremiumCardGradientComponent,
    PremiumCardGlassComponent
  ],
  imports: [
    CommonModule,
    ButtonModule
  ],
  exports: [
    CardComponent,
    PremiumCardBorderComponent,
    PremiumCardFlipComponent,
    PremiumCardGradientComponent,
    PremiumCardGlassComponent
  ],
})
export class CardModule { }