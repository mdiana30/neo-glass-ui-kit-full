import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertComponent } from './basic/alert.component';
import { PremiumAlertComponent } from './premium/premium-alert.component';

@NgModule({
  declarations: [
    AlertComponent,
    PremiumAlertComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    AlertComponent,
    PremiumAlertComponent
  ]
})
export class AlertModule {}
