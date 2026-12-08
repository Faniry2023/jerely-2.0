import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Plateform } from './plateform';

describe('Plateform', () => {
  let component: Plateform;
  let fixture: ComponentFixture<Plateform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Plateform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Plateform);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
