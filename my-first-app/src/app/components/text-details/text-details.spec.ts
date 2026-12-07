import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextDetails } from './text-details';

describe('TextDetails', () => {
  let component: TextDetails;
  let fixture: ComponentFixture<TextDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
