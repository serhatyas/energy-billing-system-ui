export interface InvoiceCalculationRequest {
  startDate: string;
  endDate: string;
  meterNumbers: string[];
}

export interface InvoiceDetail {
  meterNumber: string;
  municipality: string;
  totalConsumption: number;
  energyAmount: number;
  distributionAmount: number;
  municipalityTaxAmount: number;
  vatAmount: number;
  totalAmount: number;
  subTotal: number;
  hourlyDetails: HourlyDetail[];
}

export interface HourlyDetail {
  dateTime: string;
  consumption: number;
  ptfPrice: number;
  amount: number;
}

export interface InvoiceCalculationResponse {
  invoiceDetails: InvoiceDetail[];
  totalInvoiceAmount: number;
  totalMunicipalityTaxAmount: number;
}

export interface MunicipalityPayment {
  municipality: string;
  totalAmount: number;
  meterDetails: InvoiceDetail[];
}