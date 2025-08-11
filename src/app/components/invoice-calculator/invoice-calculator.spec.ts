import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceCalculator } from './invoice-calculator';

describe('InvoiceCalculator', () => {
  let component: InvoiceCalculator;
  let fixture: ComponentFixture<InvoiceCalculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceCalculator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvoiceCalculator);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
