import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiShowcaseComponent } from './ui-showcase.component';

import { ButtonModule } from 'src/app/components/button/button.module';
import { InputModule } from 'src/app/components/input/input.module';
import { AlertModule } from 'src/app/components/alert/alert.module';
import { BadgeModule } from 'src/app/components/badge/badge.module';
import { CardModule } from 'src/app/components/card/card.module';
import { TooltipModule } from 'src/app/components/tooltip/tooltip.module';
import { RouterModule } from '@angular/router';
import { TabsModule } from 'src/app/components/tabs/tabs.module';

@NgModule({
  declarations: [UiShowcaseComponent],
  imports: [
    CommonModule,
    RouterModule,
    ButtonModule,
    InputModule,
    AlertModule,
    BadgeModule,
    CardModule,
    TooltipModule,
    TabsModule
  ],
  exports: [UiShowcaseComponent]
})
export class UiShowcaseModule { }
