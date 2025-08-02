import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from './header.component';
import { ThemeToggleModule } from 'src/app/components/toggle/theme-toggle.module';

@NgModule({
    declarations: [
        HeaderComponent
    ],
    imports: [
        CommonModule, 
        RouterModule,
        ThemeToggleModule
    ],
    exports: [
        HeaderComponent
    ]
})
export class HeaderModule { }
