import { Component, ElementRef, HostListener, Input, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';

@Component({
    selector: 'app-premium-select',
    templateUrl: './premium-select.component.html',
    styleUrls: ['./premium-select.component.scss']
})
export class PremiumSelectComponent implements OnInit {
    @Input() label = '';
    @Input() placeholder = 'Select option';
    @Input() options: { value: string; label: string; icon?: string }[] = [];
    @Input() disabled = false;
    @Input() selected: string | null = null;

    @Output() selectedChange = new EventEmitter<string>();

    isOpen = false;
    search = '';

    @ViewChild('selectWrapper') selectWrapper!: ElementRef;

    ngOnInit(): void { }

    get filteredOptions() {
        return this.options.filter(opt =>
            opt.label.toLowerCase().includes(this.search.toLowerCase())
        );
    }

    get selectedLabel() {
        const found = this.options.find(opt => opt.value === this.selected);
        return found?.label || this.placeholder;
    }

    toggleDropdown(): void {
        if (!this.disabled) {
            this.isOpen = !this.isOpen;
        }
    }

    selectOption(option: { value: string; label: string }): void {
        this.selected = option.value;
        this.selectedChange.emit(option.value);
        this.isOpen = false;
    }

    @HostListener('document:click', ['$event'])
    handleOutsideClick(event: MouseEvent): void {
        if (this.selectWrapper && !this.selectWrapper.nativeElement.contains(event.target)) {
            this.isOpen = false;
        }
    }
}
