import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputComponent } from './basic/input.component';
import { PremiumInputComponent } from './premium/premium-input.component';
import { PremiumSelectComponent } from './premium/select/premium-select.component';

@NgModule({
  declarations: [
    InputComponent,
    PremiumInputComponent,
    PremiumSelectComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    InputComponent,
    PremiumInputComponent,
    PremiumSelectComponent
  ]
})
export class InputModule { }