import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Neutrones } from './neutrones';

describe('Neutrones', () => {
  let component: Neutrones;
  let fixture: ComponentFixture<Neutrones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Neutrones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Neutrones);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
