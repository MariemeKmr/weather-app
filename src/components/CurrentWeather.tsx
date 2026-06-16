import type { JSX } from "react";
import type { WeatherData } from "../types/weather";
import GlassCard from "./GlassCard";

interface Props {
  data: WeatherData;
  hour: number;
}

const WEATHER_ICONS: Record<string, JSX.Element> = {
  clear: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
    </svg>
  ),
  clouds: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
    </svg>
  ),
  rain: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M16 14v6M8 14v6M12 16v6"/>
    </svg>
  ),
  snow: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M8 15h.01M8 19h.01M12 17h.01M12 21h.01M16 15h.01M16 19h.01"/>
    </svg>
  ),
  thunder: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M13 12l-3 5h4l-3 5"/>
    </svg>
  ),
  night: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
    </svg>
  ),
};

function getWeatherIcon(icon: string, hour: number) {
  const isNight = hour < 6 || hour >= 20;
  if (isNight) return WEATHER_ICONS.night;
  if (icon.includes("01")) return WEATHER_ICONS.clear;
  if (icon.includes("02") || icon.includes("03") || icon.includes("04")) return WEATHER_ICONS.clouds;
  if (icon.includes("09") || icon.includes("10")) return WEATHER_ICONS.rain;
  if (icon.includes("11")) return WEATHER_ICONS.thunder;
  if (icon.includes("13")) return WEATHER_ICONS.snow;
  return WEATHER_ICONS.clear;
}

export default function CurrentWeather({ data, hour }: Props) {
  const now = new Date();
  const dateStr = now.toLocaleDateString("fr-FR", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
  const timeStr = `${String(now.getHours()).padStart(2, "0")}h${String(now.getMinutes()).padStart(2, "0")}`;

  return (
    <GlassCard className="main-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
        <div>
          <div className="city-name">{data.name}</div>
          <div className="country-label">{data.country}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", fontWeight: 300, textTransform: "capitalize" }}>{dateStr}</div>
          <div style={{ fontSize: "22px", color: "rgba(255,255,255,0.7)", fontWeight: 200, marginTop: "2px" }}>{timeStr}</div>
        </div>
      </div>

      <div className="temp-display">
        <span className="temp-big">{data.temp}</span>
        <span className="temp-unit">°C</span>
        <div style={{ marginBottom: "14px" }}>
          <div className="temp-feels">Ressenti {data.feelsLike}°C</div>
        </div>
      </div>

      <div className="weather-desc">
        <span style={{ color: "rgba(255,255,255,0.7)" }}>{getWeatherIcon(data.icon, hour)}</span>
        {data.description}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
            </svg>
          </div>
          <div className="stat-value">{data.humidity}%</div>
          <div className="stat-label">Humidité</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>
            </svg>
          </div>
          <div className="stat-value">{data.windSpeed} km/h</div>
          <div className="stat-label">Vent</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <div className="stat-value">{data.visibility} km</div>
          <div className="stat-label">Visibilité</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
          </div>
          <div className="stat-value">{data.pressure} hPa</div>
          <div className="stat-label">Pression</div>
        </div>
      </div>
    </GlassCard>
  );
}