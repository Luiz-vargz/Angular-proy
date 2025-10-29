import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cometas } from './cometas';

describe('Cometas', () => {
  let component: Cometas;
  let fixture: ComponentFixture<Cometas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cometas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cometas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
