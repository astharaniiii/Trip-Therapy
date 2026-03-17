import { Routes } from '@angular/router';
import { Hero } from './hero/hero';
import { Destinations } from './destinations/destinations';
import { Booking } from './booking/booking';
import { Contact } from './contact/contact';
import { Confirmation } from './confirmation/confirmation';
import { BookingHistory } from './booking-history/booking-history';

export const routes: Routes = [
  { path: '', component: Hero },
  { path: 'explore', component: Destinations },
  { path: 'plan', component: Booking },
  { path: 'contact', component: Contact },
  { path: 'confirmation', component: Confirmation },
  { path: 'history', component: BookingHistory },

  { path: '**', redirectTo: '' }
];