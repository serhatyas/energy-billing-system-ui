// src/app/services/invoice.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  InvoiceCalculationRequest, 
  InvoiceCalculationResponse, 
  InvoiceDetail, 
  MunicipalityPayment 
} from '../models/invoice.model';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
private apiUrl = '/api';


  constructor(private http: HttpClient) {}

  // Çoklu sayaç fatura hesaplama
  calculateInvoices(request: InvoiceCalculationRequest): Observable<InvoiceCalculationResponse> {
    return this.http.post<InvoiceCalculationResponse>(`${this.apiUrl}/Invoice/calculate`, request);
  }

  // Tek sayaç fatura hesaplama
  calculateMeterInvoice(meterNumber: string, startDate: string, endDate: string): Observable<InvoiceDetail> {
    const params = { 
      startDate: startDate, 
      endDate: endDate 
    };
    return this.http.get<InvoiceDetail>(`${this.apiUrl}/Invoice/${meterNumber}/calculate`, { params });
  }

  // Belediye ödemeleri
  getMunicipalityPayments(request: InvoiceCalculationRequest): Observable<MunicipalityPayment[]> {
    return this.http.post<MunicipalityPayment[]>(`${this.apiUrl}/Municipality/payments`, request);
  }

  // Sistem durumu kontrol
  getSystemStatus(): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/Data/status`);
  }

  // Yardımcı metodlar
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(amount);
  }

  formatNumber(num: number, decimals: number = 2): string {
    return new Intl.NumberFormat('tr-TR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num);
  }
}