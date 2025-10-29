import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Supergigantes } from './supergigantes';

describe('Supergigantes', () => {
  let component: Supergigantes;
  let fixture: ComponentFixture<Supergigantes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Supergigantes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Supergigantes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
