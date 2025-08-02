import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';

// Feature Modules
import { LandingModule } from './pages/landing/landing.module';
import { UiShowcaseModule } from './pages/ui-showcase/ui-showcase.module';
import { HeaderModule } from "./pages/landing/header/header.module";

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    LandingModule,
    UiShowcaseModule,
    HeaderModule
],
  bootstrap: [AppComponent]
})
export class AppModule {}
