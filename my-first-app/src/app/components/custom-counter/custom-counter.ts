import { Component, model } from '@angular/core';

@Component({
  selector: 'app-custom-counter',
  imports: [],
  template: `<div>
    <p>Поточне значення: {{ count() }}</p>
    <button (click)="increment()">Збільшити (+1)</button>
    <button (click)="count.set(0)">Скинути</button>
    <button (click)="decrement()">Зменшити (-1)</button>
  </div>`,
  styleUrl: './custom-counter.css',
})
export class CustomCounter {
  count = model<number>(0);

  increment() {
    this.count.update((value) => value + 1);
  }

  decrement() {
    this.count.update((value) => value - 1);
  }
}
