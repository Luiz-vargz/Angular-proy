import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cumulos } from './cumulos';

describe('Cumulos', () => {
  let component: Cumulos;
  let fixture: ComponentFixture<Cumulos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cumulos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cumulos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
