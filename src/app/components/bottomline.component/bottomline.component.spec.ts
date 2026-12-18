import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BottomlineComponent } from './bottomline.component';

describe('BottomlineComponent', () => {
  let component: BottomlineComponent;
  let fixture: ComponentFixture<BottomlineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomlineComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BottomlineComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
