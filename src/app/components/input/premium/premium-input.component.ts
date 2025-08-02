import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-premium-input',
  templateUrl: './premium-input.component.html',
  styleUrls: ['./premium-input.component.scss']
})
export class PremiumInputComponent {
  @Input() placeholder: string = '';
  @Input() disabled: boolean = false;
  @Input() type: 'text' | 'password' | 'email' | 'search' | 'number' | 'textarea' | 'checkbox' | 'range' | 'switch' | 'progress' = 'text';
  @Input() icon: string | null = null;
  @Input() iconPosition: 'left' | 'right' = 'left';
  @Input() value: any = '';
  @Input() rounded: boolean = false;
  @Input() label: string = '';
  @Input() min: number = 0;
  @Input() max: number = 100;
  @Input() step: number = 1;
  @Input() progress: number = 0;

  @Output() valueChange = new EventEmitter<any>();

  showPassword: boolean = false;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  get inputType(): string {
    if (this.type === 'password') {
      return this.showPassword ? 'text' : 'password';
    }
    if (this.type === 'switch') {
      return 'checkbox';
    }
    return this.type;
  }

  onValueChange(event: any): void {
    const inputValue = event?.target?.type === 'checkbox'
      ? event.target.checked
      : event?.target?.value;

    this.value = inputValue;

    if (this.type === 'progress') {
      this.progress = +inputValue;
    }

    this.valueChange.emit(this.value);
  }
}
