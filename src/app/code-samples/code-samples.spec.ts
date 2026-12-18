import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeSamples } from './code-samples';

describe('CodeSamples', () => {
  let component: CodeSamples;
  let fixture: ComponentFixture<CodeSamples>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeSamples],
    }).compileComponents();

    fixture = TestBed.createComponent(CodeSamples);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
