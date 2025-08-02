import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UiShowcaseComponent } from './pages/ui-showcase/ui-showcase.component';
import { LandingComponent } from './pages/landing/landing.component';

const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'ui-showcase', component: UiShowcaseComponent },
  { path: '**', redirectTo: '' } // fallback route for any undefined paths
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
