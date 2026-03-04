import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WeatherForecast } from '../_models/weather-forecast';
import { AppUser } from '../_models/app-user';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5108/';

  constructor(private http: HttpClient) {}

  getWeather(): Observable<WeatherForecast[]> {
    return this.http.get<WeatherForecast[]>(this.baseUrl + 'weatherforecast');

  }
  getUsers(): Observable<AppUser[]> {
    return this.http.get<AppUser[]>(this.baseUrl + 'api/users');
  }
  
}
