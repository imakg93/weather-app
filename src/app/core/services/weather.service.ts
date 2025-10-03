import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ICity, IForecast } from '../models/weather.model';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private http = inject(HttpClient);
  private key = 'fe3695759da76e0c9dcaf566634a08ed';
  
    getWeather(city: ICity | null): Observable<IForecast[]> {
  
      return this.http.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.key}&units=metric`).pipe(
        map((res: any) => {
          const forecasts = [];
          for (let i = 0; i < res.list.length; i += 8) {
            const forecast = res.list[i];
            forecasts.push({
              date: forecast.dt_txt,
              temperature: forecast.main.temp,
              windSpeed: forecast.wind.speed,
              description: forecast.weather[0].description,
              icon: this.mapWeatherIcon(forecast.weather[0].icon)
            });
          }
          return forecasts;
        })
      );
    }

  private mapWeatherIcon(code: string): string {
    return `https://openweathermap.org/img/wn/${code}.png`;
  }
}
