import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pulsar } from './pulsar';

describe('Pulsar', () => {
  let component: Pulsar;
  let fixture: ComponentFixture<Pulsar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pulsar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pulsar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
