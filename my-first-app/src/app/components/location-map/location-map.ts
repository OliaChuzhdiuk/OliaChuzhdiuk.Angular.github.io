import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-location-map',
  imports: [],
  templateUrl: './location-map.html',
  styleUrl: './location-map.css',
})
export class LocationMap {
  @Input() location = 'Дубно, Рівненська область';

  showLocation(): void {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.location)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
