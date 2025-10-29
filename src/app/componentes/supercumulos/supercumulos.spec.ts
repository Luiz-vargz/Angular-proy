import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Supercumulos } from './supercumulos';

describe('Supercumulos', () => {
  let component: Supercumulos;
  let fixture: ComponentFixture<Supercumulos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Supercumulos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Supercumulos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
