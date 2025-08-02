import { Component, OnInit } from '@angular/core';
import { ThemeService } from 'src/app/core/services/theme/theme.service';

@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.component.html',
  styleUrls: ['./theme-toggle.component.scss']
})
export class ThemeToggleComponent implements OnInit {
  isDark = false;
  isTransitioning = false;

  constructor(private themeService: ThemeService) { }

  ngOnInit(): void {
    this.isDark = this.themeService.getTheme() === 'dark';
  }

  toggleTheme(): void {
    this.isTransitioning = true;

    setTimeout(() => {
      this.themeService.toggleTheme();
      this.isDark = this.themeService.getTheme() === 'dark';
    }, 100);

    setTimeout(() => {
      this.isTransitioning = false;
    }, 900);
  }
}
