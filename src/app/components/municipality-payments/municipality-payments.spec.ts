import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MunicipalityPayments } from './municipality-payments';

describe('MunicipalityPayments', () => {
  let component: MunicipalityPayments;
  let fixture: ComponentFixture<MunicipalityPayments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MunicipalityPayments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MunicipalityPayments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
