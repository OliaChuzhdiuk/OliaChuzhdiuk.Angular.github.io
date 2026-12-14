import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navigation } from './components/navigation/navigation';

import { UserProfile } from './components/user-profile/user-profile';
import { UserCards } from './components/user-cards/user-cards';
import { UserCard } from './components/user-card/user-card';
import { TextDetails } from './components/text-details/text-details';
import { OrderTracking } from './components/order-tracking/order-tracking';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation, UserProfile, UserCards, UserCard, TextDetails, OrderTracking],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-first-app');
}
