import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../_services/weather.service';
import { WeatherForecast } from '../_models/weather-forecast';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.component.html'
})
export class WeatherComponent {
  forecasts: WeatherForecast[] = [];

  constructor(private weatherService: WeatherService) {}

  loadWeather() {
  this.weatherService.getWeather().subscribe({
    next: (data) => {
      console.log('weather data:', data);
      this.forecasts = data;
    },
    error: (err) => console.log('weather error:', err)
  });
}
}