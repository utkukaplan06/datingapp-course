import { Component } from '@angular/core';
import { RegisterComponent } from '../register/register';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RegisterComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  registerMode = false;

  registerToggle() {
    this.registerMode = true;
  }

  cancelRegisterMode(event: boolean) {
    this.registerMode = event;
  }
}