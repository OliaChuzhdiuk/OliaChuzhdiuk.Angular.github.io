import { Routes } from '@angular/router';
import { AboutComponent } from './pages/about/about';
import { ContactsComponent } from './pages/contacts/contacts';

export const routes: Routes = [
  {
    path: '',
    component: AboutComponent,
  },
  {
    path: 'about',
    component: AboutComponent,
  },
  {
    path: 'contacts',
    component: ContactsComponent,
  },
];
