import { Component } from '@angular/core';
import { LocationMap } from '../../components/location-map/location-map';

@Component({
  selector: 'app-about',
  imports: [LocationMap],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutComponent {
  companyName = 'Tech Solutions';
  description = 'Ми створюємо сучасні цифрові рішення для бізнесу.';

  foundedYear = 2020;
  employeesCount = 50;

  services: string[] = [
    'Розробка вебсайтів',
    'Створення мобільних застосунків',
    'IT-консультації',
    'Технічна підтримка',
  ];
}
