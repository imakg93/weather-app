import { Component, inject, Input, OnInit } from '@angular/core';
import { WeatherService } from '../../../core/services/weather.service';
import { IForecast } from '../../../core/models/weather.model';
import { ForecastItemComponent } from '../forecast-item/forecast-item.component';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-forecast-list',
  standalone: true,
  imports: [ForecastItemComponent, NgIf, NgFor],
  templateUrl: './forecast-list.component.html',
  styleUrl: './forecast-list.component.scss'
})
export class ForecastListComponent {
  @Input() forecasts: IForecast[] = [];
}
