import { animate, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-premium-alert',
  templateUrl: './premium-alert.component.html',
  styleUrls: ['./premium-alert.component.scss'],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-8px)' }),
        animate('250ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ]
})
export class PremiumAlertComponent implements OnInit {
  @Input() type: 'success' | 'warning' | 'info' | 'error' = 'info';
  @Input() message: string = '';
  @Input() autoDismiss: boolean = true;
  @Input() dismissTimeout: number = 10000;

  @Output() dismissedAlert = new EventEmitter<void>();
  @Output() retry = new EventEmitter<void>();
  @Output() undo = new EventEmitter<void>();
  @Output() dismissAll = new EventEmitter<void>();

  dismissed = false;

  ngOnInit(): void {
    if (this.autoDismiss) {
      setTimeout(() => this.triggerDismiss(), this.dismissTimeout);
    }
  }

  triggerDismiss(): void {
    this.dismissed = true;
    this.dismissedAlert.emit();
  }

  onAction(action: string): void {
    switch (action) {
      case 'Dismiss all':
        this.dismissAll.emit();
        break;
      case 'Dismiss':
        this.triggerDismiss();
        break;
      case 'Retry':
        this.retry.emit();
        break;
      case 'Undo':
        this.undo.emit();
        break;
      default:
        break;
    }
  }

  get actions(): string[] {
    switch (this.type) {
      case 'success': return ['Undo', 'Dismiss all'];
      case 'warning': return ['Dismiss', 'Dismiss all'];
      case 'info': return ['Dismiss', 'Dismiss all'];
      case 'error': return ['Retry', 'Dismiss all'];
      default: return [];
    }
  }
}
