import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ICity } from '../../../core/models/weather.model';

@Component({
  selector: 'app-city-selector',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './city-selector.component.html',
  styleUrl: './city-selector.component.scss'
})
export class CitySelectorComponent {
  cities = [
    {id: 1, name: 'Birmingham'},
    {id: 2, name: 'London'},
    {id: 2, name: 'Cardiff'}
  ];
  selectedCity: ICity | null = null;
  @Output() cityChanged = new EventEmitter<ICity | null>();

  onCitySelection(): void {
    this.cityChanged.emit(this.selectedCity);
  }
}
