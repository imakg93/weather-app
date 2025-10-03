import { Component } from '@angular/core';
import { WeatherPageComponent } from './features/weather/weather-page/weather-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WeatherPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'weather-app';
}
