import { useState, useEffect } from "react";
import type { WeatherData, ForecastDay, AirQualityData } from "../types/weather";
import {
  fetchWeatherByCity, fetchWeatherByCoords,
  fetchForecast, fetchForecastByCoords, fetchAirQuality
} from "../services/weatherApi";

interface WeatherState {
  weather: WeatherData | null;
  forecast: ForecastDay[];
  airQuality: AirQualityData | null;
  loading: boolean;
  error: string | null;
}

export function useWeather(city: string, lat: number | null, lon: number | null) {
  const [state, setState] = useState<WeatherState>({
    weather: null, forecast: [], airQuality: null, loading: true, error: null,
  });

  useEffect(() => {
    if (!city && (lat === null || lon === null)) return;

    let cancelled = false;

    const fetchAll = async () => {
      setState(s => ({ ...s, loading: true, error: null }));
      try {
        let weather: WeatherData;
        let forecast: ForecastDay[];

        if (city) {
          [weather, forecast] = await Promise.all([
            fetchWeatherByCity(city),
            fetchForecast(city),
          ]);
        } else {
          [weather, forecast] = await Promise.all([
            fetchWeatherByCoords(lat!, lon!),
            fetchForecastByCoords(lat!, lon!),
          ]);
        }

        const coordsRes = city
          ? await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`)
          : null;

        let airLat = lat!;
        let airLon = lon!;

        if (coordsRes) {
          const coords = await coordsRes.json();
          if (coords.length > 0) {
            airLat = coords[0].lat;
            airLon = coords[0].lon;
          }
        }

        const airQuality = await fetchAirQuality(airLat, airLon);

        if (!cancelled) {
          setState({ weather, forecast, airQuality, loading: false, error: null });
        }
      } catch {
        if (!cancelled) {
          setState(s => ({ ...s, loading: false, error: "Ville introuvable ou erreur réseau" }));
        }
      }
    };

    fetchAll();

    return () => { cancelled = true; };
  }, [city, lat, lon]);

  return state;
}
