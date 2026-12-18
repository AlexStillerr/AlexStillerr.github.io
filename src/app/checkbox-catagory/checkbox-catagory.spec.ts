import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckboxCatagory } from './checkbox-catagory';

describe('CheckboxCatagory', () => {
  let component: CheckboxCatagory;
  let fixture: ComponentFixture<CheckboxCatagory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckboxCatagory],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckboxCatagory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
