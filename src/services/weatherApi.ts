import axios from "axios";
import type { WeatherData, ForecastDay, AirQualityData } from "../types/weather";

interface OwmWeather {
  name: string;
  sys: { country: string; sunrise: number; sunset: number };
  main: { temp: number; feels_like: number; humidity: number; pressure: number };
  wind: { speed: number };
  weather: { description: string; icon: string }[];
  visibility: number;
}

interface OwmForecastItem {
  dt_txt: string;
  main: { temp_min: number; temp_max: number; humidity: number };
  weather: { description: string; icon: string }[];
}

axios.defaults.timeout = 10000;
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const AIR_URL = "https://api.openweathermap.org/data/2.5/air_pollution";

export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
  const res = await axios.get(`${BASE_URL}/weather`, {
    params: { q: city, appid: API_KEY, units: "metric", lang: "fr" },
  });
  return formatWeather(res.data);
}

export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  const res = await axios.get(`${BASE_URL}/weather`, {
    params: { lat, lon, appid: API_KEY, units: "metric", lang: "fr" },
  });
  return formatWeather(res.data);
}

export async function fetchForecast(city: string): Promise<ForecastDay[]> {
  const res = await axios.get(`${BASE_URL}/forecast`, {
    params: { q: city, appid: API_KEY, units: "metric", lang: "fr" },
  });
  return formatForecast(res.data.list);
}

export async function fetchForecastByCoords(lat: number, lon: number): Promise<ForecastDay[]> {
  const res = await axios.get(`${BASE_URL}/forecast`, {
    params: { lat, lon, appid: API_KEY, units: "metric", lang: "fr" },
  });
  return formatForecast(res.data.list);
}

export async function fetchAirQuality(lat: number, lon: number): Promise<AirQualityData> {
  const res = await axios.get(AIR_URL, {
    params: { lat, lon, appid: API_KEY },
  });
  const { main, components } = res.data.list[0];
  return {
    aqi: main.aqi,
    co: components.co,
    pm2_5: components.pm2_5,
    pm10: components.pm10,
    no2: components.no2,
    o3: components.o3,
  };
}

function formatWeather(data: OwmWeather): WeatherData {
  return {
    name: data.name,
    country: data.sys.country,
    temp: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6),
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    visibility: Math.round(data.visibility / 1000),
    pressure: data.main.pressure,
  };
}

function formatForecast(list: OwmForecastItem[]): ForecastDay[] {
  const daily: Record<string, OwmForecastItem[]> = {};
  list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];
    if (!daily[date]) daily[date] = [];
    daily[date].push(item);
  });

  return Object.entries(daily).slice(0, 7).map(([date, items]) => ({
    date,
    tempMin: Math.round(Math.min(...items.map((i) => i.main.temp_min))),
    tempMax: Math.round(Math.max(...items.map((i) => i.main.temp_max))),
    description: items[Math.floor(items.length / 2)].weather[0].description,
    icon: items[Math.floor(items.length / 2)].weather[0].icon,
    humidity: Math.round(items.reduce((s, i) => s + i.main.humidity, 0) / items.length),
  }));
}