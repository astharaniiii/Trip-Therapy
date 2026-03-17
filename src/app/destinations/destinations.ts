import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './destinations.html',
  styleUrls: ['./destinations.css']
})
export class Destinations {

  searchText = '';
  selectedType = '';
  selectedDestination:any = null;

  constructor(private router: Router) {}

  recentDestinations:any[] = [];

  destinations = [
    {
      name: 'Goa',
      description: 'Beautiful beach destination famous for nightlife',
      image: 'assets/goa.jpg',
      type: 'Beaches'
    },
    {
      name: 'Puri',
      description: 'Popular tourist place known for Jagannath Temple, sea beach and Rath Yatra festival',
      image: 'assets/puri.jpg',
      type: ['Beaches','Temples']
      
    },
    {
      name: 'Manali',
      description: 'Popular hill station in Himachal Pradesh',
      image: 'assets/manali.jpg',
      type: 'Mountains'
    },
    {
      name: 'Rishikesh',
      description: 'Adventure and spiritual destination known for river rafting, yoga retreats and scenic mountains',
      image: 'assets/rishikesh.jpg',
      type: ['Adventure', 'Temples', 'Mountains']
    },

    {
      name: 'Jaipur',
      description: 'The pink city full of heritage and forts',
      image: 'assets/jaipur.jpg',
      type: 'Cities'
    },
    {
      name: 'Kerala',
      description: 'God’s Own Country known for backwaters, tea plantations and beautiful beaches',
      image: 'assets/kerala.jpg',
      type: ['Beaches', 'Mountains', 'Nature']
    },
    {
      name: 'Ladakh',
      description: 'Famous for breathtaking mountains, monasteries and beautiful high-altitude lakes',
      image: 'assets/ladakh.jpg',
      type: ['Mountains', 'Adventure', 'Nature']
    },
    {
      name: 'Varanasi',
      description: 'Spiritual city famous for ghats, temples and the holy Ganga Aarti',
      image: 'assets/varanasi.jpg',
      type: ['Temples', 'Historical', 'Spiritual']
    },
    {
      name: 'Kolkata',
      description: 'Cultural capital of India known for historic landmarks, temples and rich heritage',
      image: 'assets/kolkata.jpg',
      type: ['Cultural', 'Historical', 'Temples']
    },


  ];

  get filteredDestinations() {
  return this.destinations.filter(place => {

    const matchesSearch =
      place.name.toLowerCase().includes(this.searchText.toLowerCase());

    const matchesType =
      this.selectedType === '' ||
      (Array.isArray(place.type)
        ? place.type.includes(this.selectedType)
        : place.type === this.selectedType);

    return matchesSearch && matchesType;
  });
}

 openDetails(place:any){
    this.selectedDestination = place;
    if(!this.recentDestinations.includes(place)){
     this.recentDestinations.unshift(place);
    }
  }

  closeDetails(){
    this.selectedDestination = null;
  }
  goToBooking(place:any){

this.router.navigate(['/plan'], {
state: { destination: place }
});

}

}