export interface ICity {
    id: number;
    name: string;
}

export interface IForecast {
  date: string;
  temperature: number;
  windSpeed: number;
  description: string;
  icon: string;
}