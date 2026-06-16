export interface WeatherData {
  name: string;
  country: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  sunrise: number;
  sunset: number;
  visibility: number;
  pressure: number;
}

export interface ForecastDay {
  date: string;
  tempMin: number;
  tempMax: number;
  description: string;
  icon: string;
  humidity: number;
}

export interface AirQualityData {
  aqi: number;
  co: number;
  pm2_5: number;
  pm10: number;
  no2: number;
  o3: number;
}