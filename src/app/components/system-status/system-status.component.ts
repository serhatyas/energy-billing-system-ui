import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil, finalize } from 'rxjs';
import { InvoiceService } from '../../services/invoice.service';

interface SystemStatusInfo {
  isDataLoaded: boolean;
  apiStatus: 'Online' | 'Offline' | 'Error';
  lastUpdateTime: string;
  errorMessage?: string;
}

@Component({
  selector: 'app-system-status',
  standalone: false,
  templateUrl: './system-status.component.html',
  styleUrls: ['./system-status.component.scss']
})
export class SystemStatusComponent implements OnInit, OnDestroy {
  loading = false;
  systemStatus: SystemStatusInfo = {
    isDataLoaded: false,
    apiStatus: 'Offline',
    lastUpdateTime: ''
  };
  
  // Memory leak prevention
  private destroy$ = new Subject<void>();

  constructor(private invoiceService: InvoiceService) {}

  ngOnInit(): void {
    // Component yüklendiğinde otomatik kontrol et
    setTimeout(() => {
      this.refreshStatus();
    }, 1000);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  refreshStatus(): void {
    this.loading = true;

    this.invoiceService.getSystemStatus()
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (isLoaded: boolean) => {
          this.systemStatus = {
            isDataLoaded: isLoaded,
            apiStatus: 'Online',
            lastUpdateTime: new Date().toLocaleString('tr-TR')
          };
          console.log('✅ Sistem durumu:', this.systemStatus);
        },
        error: (error) => {
          this.systemStatus = {
            isDataLoaded: false,
            apiStatus: 'Error',
            lastUpdateTime: new Date().toLocaleString('tr-TR'),
            errorMessage: this.getErrorMessage(error)
          };
          console.error('❌ Sistem durumu hatası:', error);
        }
      });
  }

  private getErrorMessage(error: any): string {
    if (error?.status === 0) {
      return 'API sunucusuna bağlanılamıyor';
    }
    if (error?.status >= 500) {
      return 'Sunucu hatası';
    }
    return 'Bilinmeyen hata';
  }
}