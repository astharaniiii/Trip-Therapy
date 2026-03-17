import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../services/booking.service';

@Component({
selector: 'app-booking-history',
standalone: true,
imports: [CommonModule],
templateUrl: './booking-history.html',
styleUrls: ['./booking-history.css']
})

export class BookingHistory {

bookings:any[] = [];

constructor(private bookingService:BookingService){
this.bookings = this.bookingService.getBookings();
}

}