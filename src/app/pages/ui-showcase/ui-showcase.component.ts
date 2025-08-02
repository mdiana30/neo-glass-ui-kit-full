import { Component } from '@angular/core';

interface Alert {
  id: number;
  type: 'success' | 'warning' | 'info' | 'error';
  message: string;
}

@Component({
  selector: 'app-ui-showcase',
  templateUrl: './ui-showcase.component.html',
  styleUrls: ['./ui-showcase.component.scss']
})
export class UiShowcaseComponent {
  premiumAlerts: Alert[] = [
    { id: 1, type: 'success', message: 'Premium success alert' },
    { id: 2, type: 'warning', message: 'Premium warning alert' },
    { id: 3, type: 'info', message: 'Premium info alert' },
    { id: 4, type: 'error', message: 'Premium error alert' }
  ];

  toastMsg: string | null = null;
  selectedOption: string = '';

  onDismiss(id: number): void {
    this.premiumAlerts = this.premiumAlerts.filter(alert => alert.id !== id);
  }

  onDismissAll(): void {
    this.premiumAlerts = [];
  }

  onRetry(): void {
    this.toastMsg = 'Retry clicked at ' + new Date().toLocaleTimeString();
  }

  onUndo(): void {
    this.toastMsg = 'Undo clicked at ' + new Date().toLocaleTimeString();
  }
}
