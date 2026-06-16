import type { AirQualityData } from "../types/weather";
import GlassCard from "./GlassCard";
interface Props {
  data: AirQualityData;
}

const AQI_LEVELS = [
  { max: 1, label: "Excellente", color: "#4ade80" },
  { max: 2, label: "Bonne", color: "#86efac" },
  { max: 3, label: "Modérée", color: "#fde047" },
  { max: 4, label: "Mauvaise", color: "#f97316" },
  { max: 5, label: "Très mauvaise", color: "#ef4444" },
];

export default function AirQuality({ data }: Props) {
  const level = AQI_LEVELS[data.aqi - 1] || AQI_LEVELS[0];

  return (
    <GlassCard style={{ padding: "20px" }}>
      <div className="section-title">Qualité de l&apos;air</div>
      <div className="aqi-badge">
        <div className="aqi-dot" style={{ background: level.color }} />
        <span className="aqi-text">{level.label} · AQI {data.aqi}</span>
      </div>
      <div className="air-grid">
        {[
          { label: "PM2.5", value: data.pm2_5.toFixed(1) },
          { label: "PM10", value: data.pm10.toFixed(1) },
          { label: "NO2", value: data.no2.toFixed(1) },
          { label: "O3", value: data.o3.toFixed(1) },
        ].map(item => (
          <div key={item.label} className="air-item">
            <div className="air-value">{item.value}</div>
            <div className="air-label">{item.label}</div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}