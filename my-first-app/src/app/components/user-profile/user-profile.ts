import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  imports: [],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile {
  name: string = 'Olha';
  age: number = 35;
  profession: string = 'Frontend Developer';
  city: string = 'Ukraine';
}
