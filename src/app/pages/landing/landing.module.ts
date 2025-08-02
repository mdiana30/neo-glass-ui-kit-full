import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingComponent } from './landing.component';
import { ButtonModule } from 'src/app/components/button/button.module';
import { InputModule } from 'src/app/components/input/input.module';
import { AlertModule } from 'src/app/components/alert/alert.module';
import { BadgeModule } from 'src/app/components/badge/badge.module';
import { CardModule } from 'src/app/components/card/card.module';
import { FaqModule } from './faq/faq.module';
import { FeaturesModule } from './features/features.module';
import { HeroModule } from './hero/hero.module';
import { PricingModule } from './pricing/pricing.module';
import { TestimonialsModule } from './testimonials/testimonials.module';
import { ContactFormModule } from './contact-form/contact-form.module';
import { UiShowcaseModule } from '../ui-showcase/ui-showcase.module';
import { FooterModule } from './footer/footer.module';
import { RouterModule } from '@angular/router';
import { HeaderModule } from './header/header.module';

@NgModule({
    declarations: [LandingComponent],
    imports: [
        CommonModule,
        ButtonModule,
        InputModule,
        AlertModule,
        BadgeModule,
        CardModule,
        FaqModule,
        FeaturesModule,
        HeroModule,
        PricingModule,
        TestimonialsModule,
        FooterModule,
        ContactFormModule,
        UiShowcaseModule,
        RouterModule,
        HeaderModule
    ],
    exports: [LandingComponent]
})
export class LandingModule { }

