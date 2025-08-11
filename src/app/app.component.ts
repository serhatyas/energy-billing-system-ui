import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Enerji Fatura Hesaplama Sistemi';
  activeTab: 'invoice' | 'municipality' | 'status' = 'invoice';

  setActiveTab(tab: 'invoice' | 'municipality' | 'status') {
    this.activeTab = tab;
  }

  isTabActive(tab: 'invoice' | 'municipality' | 'status') {
    return this.activeTab === tab;
  }
}
