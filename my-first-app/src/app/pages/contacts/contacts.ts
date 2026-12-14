import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LocationMap } from '../../components/location-map/location-map';
import { Contact } from '../../models/contact.type';

@Component({
  selector: 'app-contacts',
  imports: [FormsModule, LocationMap],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class ContactsComponent {
  contact: Contact = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  isSubmitted = false;

  onSubmit(): void {
    console.log('Дані форми:', this.contact);

    this.isSubmitted = true;
  }
}
