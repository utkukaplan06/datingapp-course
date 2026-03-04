import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { WeatherComponent } from './weather/weather.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, WeatherComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent {
  private http = inject(HttpClient);

  users: any[] = [];

private baseUrl = '/api/';
  loadUsers() {
    this.http.get<any[]>(this.baseUrl + 'users').subscribe({
      next: (res) => (this.users = res),
      error: (err) => console.log('LoadUsers error:', err),
    });
  }
}