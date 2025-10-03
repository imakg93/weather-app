import { Component, Input } from '@angular/core';
import { IForecast } from '../../../core/models/weather.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-forecast-item',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './forecast-item.component.html',
  styleUrl: './forecast-item.component.scss'
})
export class ForecastItemComponent {
  @Input() forecast!: IForecast;
}
