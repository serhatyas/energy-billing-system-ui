import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { InvoiceCalculatorComponent } from './components/invoice-calculator/invoice-calculator.component';
import { MunicipalityPaymentsComponent } from './components/municipality-payments/municipality-payments.component';
import { SystemStatusComponent } from './components/system-status/system-status.component';

@NgModule({
  declarations: [
    AppComponent,
    InvoiceCalculatorComponent,
    MunicipalityPaymentsComponent,
    SystemStatusComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    CommonModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
