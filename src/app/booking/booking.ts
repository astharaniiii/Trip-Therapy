import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../services/booking.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class Booking implements OnInit {

  constructor(
    private bookingService: BookingService,
    private router: Router,
    private route: ActivatedRoute
  ){}

  selectedDestination:any = null;
  selectedTour:any = null;

  booking = {
    date: '',
    people: 1,
    name: '',
    email: '',
    phone: ''
  };

  destinations = [

    {
      name: 'Goa',
      tours: [
        {name:'Beach Fun Tour', price:12000, duration:'3 Days', description:'Enjoy beaches and nightlife'},
        {name:'Adventure Tour', price:18000, duration:'5 Days', description:'Water sports and island trips'}
      ]
    },

    {
      name: 'Manali',
      tours: [
        {name:'Snow Tour', price:15000, duration:'4 Days', description:'Snow activities and mountain views'},
        {name:'Trekking Tour', price:22000, duration:'6 Days', description:'Himalayan trekking experience'}
      ]
    },

    {
      name: 'Jaipur',
      tours: [
        {name:'Heritage Tour', price:9000, duration:'2 Days', description:'Explore forts and palaces'},
        {name:'Cultural Tour', price:14000, duration:'4 Days', description:'Experience Rajasthani culture'}
      ]
    },

    {
      name:'Kerala',
      tours:[
        {name:'Backwater Tour', price:20000, duration:'5 Days', description:'Houseboat experience'},
        {name:'Nature Tour', price:17000, duration:'4 Days', description:'Tea gardens and waterfalls'}
      ]
    }

  ];

  submitBooking() {
   const bookingData = {
   ...this.booking,
   destination: this.selectedDestination?.name,
   tour: this.selectedTour?.name
  };

  this.bookingService.addBooking(bookingData);

  this.router.navigate(['/confirmation']);

}

  getTotalPrice(){
    if(!this.selectedTour){
      return 0;
    }
    return this.selectedTour.price * this.booking.people;
  }

  ngOnInit(){

    const nav = this.router.getCurrentNavigation();

    if(nav?.extras?.state?.['destination']){
      this.selectedDestination = nav.extras.state['destination'];
    }

    this.route.queryParams.subscribe(params => {

      const destinationName = params['destination'];

      if(destinationName){
        this.selectedDestination = this.destinations.find(
          d => d.name === destinationName
        );
      }

    });

  }

}