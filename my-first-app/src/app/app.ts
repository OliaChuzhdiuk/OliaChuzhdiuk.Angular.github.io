import { Component, signal } from '@angular/core';
import { UserProfile } from './components/user-profile/user-profile';
import { UserCards } from './components/user-cards/user-cards';

@Component({
  selector: 'app-root',
  imports: [UserProfile, UserCards],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('my-first-app');
}
