import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Enanas } from './enanas';

describe('Enanas', () => {
  let component: Enanas;
  let fixture: ComponentFixture<Enanas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Enanas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Enanas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
