import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { Navigation } from './components/navigation/navigation';

// import { UserProfile } from './components/user-profile/user-profile';
// import { UserCards } from './components/user-cards/user-cards';
// import { UserCard } from './components/user-card/user-card';
// import { TextDetails } from './components/text-details/text-details';
// import { OrderTracking } from './components/order-tracking/order-tracking';
// import { CustomCounter } from './components/custom-counter/custom-counter';
import { Highlight } from './directive/highlight';
import { OnlyNumbers } from './directive/only-numbers';
import { TruncatePipe } from './pipes/truncate-pipe';
import { MaskPipe } from './pipes/mask-pipe';

@Component({
  selector: 'app-root',
  imports: [
    // RouterOutlet,
    // Navigation,
    // UserProfile,
    // UserCards,
    // UserCard,
    // TextDetails,
    // OrderTracking,
    // CustomCounter,
    Highlight,
    OnlyNumbers,
    TruncatePipe,
    MaskPipe,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-first-app');
  parentCount = signal(10);
  myColor = 'lightblue';
  longDescription =
    'Angular is a powerful framework for building modern web applications. It provides tools for creating dynamic and scalable applications.';

  isExpanded = signal(false);

  toggleText(): void {
    this.isExpanded.update((value) => !value);
  }

  cardNumber = '4149499100001234';
  phoneNumber = '380671234567';
}
