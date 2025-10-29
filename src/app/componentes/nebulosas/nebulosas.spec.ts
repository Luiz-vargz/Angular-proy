import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nebulosas } from './nebulosas';

describe('Nebulosas', () => {
  let component: Nebulosas;
  let fixture: ComponentFixture<Nebulosas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nebulosas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nebulosas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
