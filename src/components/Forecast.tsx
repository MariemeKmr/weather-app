import type { ForecastDay } from "../types/weather";
import GlassCard from "./GlassCard";
interface Props {
  data: ForecastDay[];
}

const DAYS: Record<string, string> = {
  "0": "Dim", "1": "Lun", "2": "Mar", "3": "Mer", "4": "Jeu", "5": "Ven", "6": "Sam"
};

function ForecastIcon({ icon }: { icon: string }) {
  if (icon.includes("01")) return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "rgba(255,255,255,0.6)" }}>
      <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
    </svg>
  );
  if (icon.includes("09") || icon.includes("10")) return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "rgba(255,255,255,0.6)" }}>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M16 14v6M8 14v6M12 16v6"/>
    </svg>
  );
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "rgba(255,255,255,0.6)" }}>
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
    </svg>
  );
}

export default function Forecast({ data }: Props) {
  return (
    <GlassCard style={{ padding: "20px" }}>
      <div className="section-title">Prévisions 7 jours</div>
      {data.map((day, i) => {
        const d = new Date(day.date);
        const dayName = DAYS[String(d.getDay())];
        return (
          <div key={i} className="forecast-row">
            <span className="forecast-day">{dayName}</span>
            <ForecastIcon icon={day.icon} />
            <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
              </svg>
              {day.humidity}%
            </div>
            <span>
              <span className="forecast-max">{day.tempMax}°</span>
              <span className="forecast-min">{day.tempMin}°</span>
            </span>
          </div>
        );
      })}
    </GlassCard>
  );
}