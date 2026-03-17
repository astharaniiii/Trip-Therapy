import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  bookings:any[] = [];

  addBooking(data:any){
    this.bookings.push(data);
    console.log("Booking stored:", this.bookings);
  }
  
  getBookings(){
   return this.bookings;
  }

}

