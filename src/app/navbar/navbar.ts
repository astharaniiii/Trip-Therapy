import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit {

  showProfile = false;
  user: any = null;

  // ✅ runs on load
  ngOnInit(){
    const data = localStorage.getItem('currentUser');
    if(data){
      this.user = JSON.parse(data);
    }
  }

  // ✅ toggle profile dropdown
  toggleProfile(){
    this.showProfile = !this.showProfile;
  }

  // ✅ logout
  logout(){
    localStorage.removeItem('currentUser');
    this.user = null;
    this.showProfile = false;

    window.location.href = '/';
  }

  goToLogin(){
   window.location.href = '/'; // goes to home (hero login modal)
  }

  // ✅ dark mode
  toggleDarkMode(){
    document.body.classList.toggle('dark-mode');
  }

  

}