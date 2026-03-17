import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css']
})
export class Hero {
showLogin = false;
showRegister = false;
showPassword = false;
showConfirmPassword = false;
errorMsg = '';

loginData = {
  username: '',
  password: ''
};

registerData:any = {
  firstName: '',
  lastName: '',
  dob: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

 users:any[] = [];


openLogin(){
  this.showLogin = true;
}

closeLogin(){
  this.showLogin = false;
}

openRegister(){
  this.showLogin = false;
  this.showRegister = true;
}

closeRegister(){
  this.showRegister = false;
}


register(){

  if(this.registerData.password !== this.registerData.confirmPassword){
    this.errorMsg = "Passwords do not match!";
    return;
  }

  this.errorMsg = '';

  let users = JSON.parse(localStorage.getItem('users') || '[]');

  const exists = users.find((u:any) =>
     u.email.trim().toLowerCase() === this.registerData.email.trim().toLowerCase());
  if(exists){
    alert("User already exists!");
    return;
  }
  users.push({ 
    ...this.registerData.email.trim().toLowerCase()
  });
  localStorage.setItem('users', JSON.stringify(users));

  alert("Successfully Registered!");

  this.showRegister = false;

  this.registerData = {
    firstName: '',
    lastName: '',
    dob: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };
}

login(){

  const users = JSON.parse(localStorage.getItem('users') || '[]');

  const user = this.users.find(u =>
    (u.email === this.loginData.username ||
     u.phone === this.loginData.username) &&
    u.password === this.loginData.password
  );

  if(user){
    alert("Login Successful");
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.showLogin = false;

    // 🔥 clear form
    this.loginData = {
      username: '',
      password: ''
    };

  }else{
    alert("User not found! Please register");
  }
}
getPasswordStrength(){
  const pass = this.registerData.password;

  if(pass.length < 4) return 'Weak';
  if(pass.length < 8) return 'Medium';
  return 'Strong';
} 

isLoggedIn = false;

ngOnInit(){
  const user = localStorage.getItem('currentUser');
  this.isLoggedIn = !!user;
}
 
}