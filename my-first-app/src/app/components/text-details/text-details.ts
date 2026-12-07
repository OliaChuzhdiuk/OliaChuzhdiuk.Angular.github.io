import { Component } from '@angular/core';

@Component({
  selector: 'app-text-details',
  imports: [],
  templateUrl: './text-details.html',
  styleUrl: './text-details.css',
})
export class TextDetails {
  showDetails = false;

  toggleDetails() {
    this.showDetails = !this.showDetails;
  }
}
