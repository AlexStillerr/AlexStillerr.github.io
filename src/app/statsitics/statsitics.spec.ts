import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Statsitics } from './statsitics';

describe('Statsitics', () => {
  let component: Statsitics;
  let fixture: ComponentFixture<Statsitics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Statsitics],
    }).compileComponents();

    fixture = TestBed.createComponent(Statsitics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
