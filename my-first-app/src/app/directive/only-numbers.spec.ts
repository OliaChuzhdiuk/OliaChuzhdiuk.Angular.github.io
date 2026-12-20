import { OnlyNumbers } from './only-numbers';
import { ElementRef } from '@angular/core';

describe('OnlyNumbers', () => {
  it('should create an instance', () => {
    const elementRef = new ElementRef(document.createElement('input'));
    const directive = new OnlyNumbers(elementRef);
    expect(directive).toBeTruthy();
  });
});
