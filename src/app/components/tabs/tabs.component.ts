import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-tabs',
    templateUrl: './tabs.component.html',
    styleUrls: ['./tabs.component.scss'],
})
export class TabsComponent {
    @Input() tabs: { label: string; key: string }[] = [];
    activeTab: string = '';

    ngOnInit() {
        if (this.tabs.length > 0) {
            this.activeTab = this.tabs[0].key;
        }
    }

    selectTab(tabKey: string) {
        this.activeTab = tabKey;
    }

    isActive(tabKey: string): boolean {
        return this.activeTab === tabKey;
    }
}
