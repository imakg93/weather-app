import { Component, inject } from '@angular/core';
import { CitySelectorComponent } from '../city-selector/city-selector.component';
import { ForecastListComponent } from '../forecast-list/forecast-list.component';
import { WeatherService } from '../../../core/services/weather.service';
import { ICity, IForecast } from '../../../core/models/weather.model';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';

@Component({
  selector: 'app-weather-page',
  standalone: true,
  imports: [CitySelectorComponent, ForecastListComponent, LoaderComponent],
  templateUrl: './weather-page.component.html',
  styleUrl: './weather-page.component.scss'
})
export class WeatherPageComponent {
  private weatherService = inject(WeatherService);
  forecasts: IForecast[] = [];
  loading: boolean = false;

  loadWeather(city: ICity| null) {
    this.loading = true;
    this.weatherService.getWeather(city).subscribe(
      (res: IForecast[]) => {
        this.forecasts = res;
        this.loading = false;
      },
      (error) => {
        alert(error);
        this.loading = false;
      }
    );
  }
}
