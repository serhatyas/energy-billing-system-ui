import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil, finalize } from 'rxjs';
import { InvoiceService } from '../../services/invoice.service';
import { MunicipalityPayment } from '../../models/invoice.model';

@Component({
  selector: 'app-municipality-payments',
  standalone: false,
  templateUrl: './municipality-payments.component.html',
  styleUrls: ['./municipality-payments.component.scss']
})
export class MunicipalityPaymentsComponent implements OnInit, OnDestroy {
  loading = false;
  municipalityPayments: MunicipalityPayment[] = [];
  errorMessage = '';
  totalAmount = 0;
  
  // Memory leak prevention
  private destroy$ = new Subject<void>();

  constructor(private invoiceService: InvoiceService) {}

  ngOnInit(): void {
    // Component yüklendiğinde otomatik yükle
    this.loadMunicipalityPayments();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadMunicipalityPayments(): void {
    this.loading = true;
    this.errorMessage = '';
    this.municipalityPayments = [];

    // 2024 Temmuz ayı için belediye ödemelerini getir
    const request = {
      startDate: '2024-07-01T00:00:00',
      endDate: '2024-07-31T23:59:59',
      meterNumbers: []
    };

    this.invoiceService.getMunicipalityPayments(request)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (data: MunicipalityPayment[]) => {
          this.municipalityPayments = data;
          this.calculateTotal();
          console.log('✅ Belediye ödemeleri yüklendi:', data);
        },
        error: (error) => {
          this.errorMessage = this.getErrorMessage(error);
          console.error('❌ Belediye ödemeleri hatası:', error);
        }
      });
  }

  private calculateTotal(): void {
    this.totalAmount = this.municipalityPayments.reduce(
      (sum, municipality) => sum + municipality.totalAmount, 
      0
    );
  }

  private getErrorMessage(error: any): string {
    if (error?.error?.message) {
      return error.error.message;
    }
    if (error?.message) {
      return error.message;
    }
    if (error?.status === 0) {
      return 'API sunucusuna bağlanılamıyor. Lütfen sunucu durumunu kontrol edin.';
    }
    if (error?.status >= 500) {
      return 'Sunucu hatası oluştu. Lütfen daha sonra tekrar deneyin.';
    }
    return 'Belediye ödemeleri yüklenirken hata oluştu.';
  }

  // Formatting methods
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(amount || 0);
  }

  formatNumber(num: number, decimals: number = 2): string {
    return new Intl.NumberFormat('tr-TR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num || 0);
  }

  // TrackBy function for performance
  trackByMunicipality(index: number, item: MunicipalityPayment): string {
    return item.municipality;
  }

  // Show municipality details
  showMunicipalityDetails(municipality: MunicipalityPayment): void {
    console.log('Municipality details:', municipality);
    // Modal açmak için bu metodu kullanabilirsiniz
    alert(`${municipality.municipality} belediyesi detay bilgileri:\n\n` +
          `Toplam Tutar: ${this.formatCurrency(municipality.totalAmount)}\n` +
          `Sayaç Sayısı: ${municipality.meterDetails.length}\n` +
          `Sayaçlar: ${municipality.meterDetails.map(m => m.meterNumber).join(', ')}`);
  }

  // Refresh data
  refreshData(): void {
    this.loadMunicipalityPayments();
  }

  // Get total meter count
  getTotalMeterCount(): number {
    return this.municipalityPayments.reduce((sum, municipality) => 
      sum + municipality.meterDetails.length, 0
    );
  }
}