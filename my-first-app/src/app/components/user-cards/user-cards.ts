import { Component } from '@angular/core';

@Component({
  selector: 'app-user-cards',
  imports: [],
  templateUrl: './user-cards.html',
  styleUrl: './user-cards.css',
})
export class UserCards {
  username = 'Олексій';
  role = 'Frontend Developer';
  avatarUrl = 'https://angular.dev';
  isOnline = true;
  skillsCount = 5;

  sendMessage(): void {
    alert('Повідомлення надіслано!');
  }
}
