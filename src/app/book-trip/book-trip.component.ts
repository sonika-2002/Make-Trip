import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-book-trip',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './book-trip.component.html',
  styleUrl: './book-trip.component.css'
})
export class BookTripComponent {
  
  bookingObj: FormGroup = new FormGroup({
    firstName: new FormControl("",[Validators.required, Validators.minLength(3)]),
    lastName: new FormControl("", [Validators.required, Validators.minLength(3)]),
    contact: new FormControl("", [Validators.required]),
    email: new FormControl("", [Validators.required]),
    address: new FormControl("", [Validators.required]),
    states: new FormControl("", [Validators.required]),
    destination: new FormControl("", [Validators.required]),
    booking: new FormControl("", [Validators.required]),
    journey: new FormControl("", [Validators.required]),
    numPassenger: new FormControl("", [Validators.required]),
    namePassenger: new FormControl("", [Validators.required]),
  })

  formValue: any;
  onSubmit(){
    debugger;
    this.formValue = this.bookingObj.value
    alert('Congratulations your trip is booked successfully')
    this.onReset()
  }

  onReset(){
    this.bookingObj = new FormGroup({
    firstName: new FormControl(""),
    lastName: new FormControl(""),
    contact: new FormControl(""),
    email: new FormControl(""),
    address: new FormControl(""),
    states: new FormControl(""),
    destination: new FormControl(""),
    booking: new FormControl(""),
    journey: new FormControl(""),
    numPassenger: new FormControl(""),
    namePassenger: new FormControl("")
  })
  }
}
