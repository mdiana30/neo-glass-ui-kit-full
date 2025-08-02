import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './basic/button.component';
import { PremiumButtonComponent } from './premium/premium-button.component';

@NgModule({
  declarations: [ButtonComponent, PremiumButtonComponent],
  imports: [CommonModule],
  exports: [ButtonComponent, PremiumButtonComponent]
})
export class ButtonModule { }