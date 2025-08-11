import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject, takeUntil, finalize } from 'rxjs';
import { InvoiceService } from '../../services/invoice.service';
import { InvoiceCalculationResponse, InvoiceDetail } from '../../models/invoice.model';

@Component({
  selector: 'app-invoice-calculator',
  standalone: false,
  templateUrl: './invoice-calculator.component.html',
  styleUrls: ['./invoice-calculator.component.scss']
})
export class InvoiceCalculatorComponent implements OnInit, OnDestroy {
  invoiceForm: FormGroup;
  loading = false;
  results: InvoiceCalculationResponse | null = null;
  errorMessage = '';
  
  // Memory leak prevention
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private invoiceService: InvoiceService
  ) {
    // Form'u direkt constructor'da initialize et - 2024 tarihleriyle
    this.invoiceForm = this.fb.group({
      startDate: ['2024-07-01', Validators.required],
      endDate: ['2024-07-31', Validators.required],
      meterSelect: ['']
    });
  }

  ngOnInit(): void {
    // Tarihler constructor'da zaten ayarlandı, setDefaultDates'e gerek yok
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setDefaultDates(): void {
    // Eski haliyle bırak - kullanıcı manuel ayarlasın
    this.invoiceForm.patchValue({
      startDate: '2024-07-01',
      endDate: '2024-07-31'
    });
  }

  onSubmit(): void {
    if (this.invoiceForm.invalid) {
      this.invoiceForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.results = null;

    const formValue = this.invoiceForm.value;
    const request = {
      startDate: formValue.startDate + 'T00:00:00',
      endDate: formValue.endDate + 'T23:59:59',
      meterNumbers: formValue.meterSelect ? [formValue.meterSelect] : []
    };

    this.invoiceService.calculateInvoices(request)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (data: InvoiceCalculationResponse) => {
          this.results = data;
          console.log('✅ Fatura hesaplama başarılı:', data);
        },
        error: (error) => {
          this.errorMessage = this.getErrorMessage(error);
          console.error('❌ API Hatası:', error);
        }
      });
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
    return 'Bilinmeyen bir hata oluştu.';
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

  // TrackBy function for better performance
  trackByMeterNumber(index: number, item: InvoiceDetail): string {
    return item.meterNumber;
  }

  // Form reset
  resetForm(): void {
    this.results = null;
    this.errorMessage = '';
    this.setDefaultDates();
    this.invoiceForm.get('meterSelect')?.setValue('');
  }

  // Validation helpers
  get isFormValid(): boolean {
    return this.invoiceForm.valid;
  }

  get startDateError(): string | null {
    const control = this.invoiceForm.get('startDate');
    if (control?.errors && control.touched) {
      return 'Başlangıç tarihi gereklidir';
    }
    return null;
  }

  get endDateError(): string | null {
    const control = this.invoiceForm.get('endDate');
    if (control?.errors && control.touched) {
      return 'Bitiş tarihi gereklidir';
    }
    return null;
  }
}