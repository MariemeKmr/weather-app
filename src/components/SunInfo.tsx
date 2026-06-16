import { useState, useEffect } from "react";
import type { WeatherData } from "../types/weather";
import GlassCard from "./GlassCard";

interface Props {
  data: WeatherData;
}

function formatTime(unix: number): string {
  const d = new Date(unix * 1000);
  return `${String(d.getHours()).padStart(2, "0")}h${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function SunInfo({ data }: Props) {
  const [now, setNow] = useState(() => Date.now() / 1000);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now() / 1000), 60000);
    return () => clearInterval(id);
  }, []);

  const total = data.sunset - data.sunrise;
  const elapsed = Math.max(0, Math.min(now - data.sunrise, total));
  const pct = total > 0 ? Math.round((elapsed / total) * 100) : 0;

  return (
    <GlassCard style={{ padding: "20px" }}>
      <div className="section-title">Lever et coucher du soleil</div>
      <div className="sun-bar-wrap">
        <div className="sun-bar-bg">
          <div className="sun-bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="sun-dot" style={{ left: `${pct}%` }} />
      </div>
      <div className="sun-times">
        <div className="sun-item">
          <svg className="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,200,100,0.85)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/><circle cx="12" cy="12" r="4"/>
          </svg>
          <div className="sun-time">{formatTime(data.sunrise)}</div>
          <div className="sun-label">Lever</div>
        </div>
        <div className="sun-item">
          <svg className="sun-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,150,80,0.85)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 10V2M4.22 12.22l1.42 1.42M1 18h2M21 18h2M18.36 13.64l1.42-1.42M12 10a4 4 0 0 1 4 4"/><path d="M5 18a7 7 0 0 1 14 0"/>
          </svg>
          <div className="sun-time">{formatTime(data.sunset)}</div>
          <div className="sun-label">Coucher</div>
        </div>
      </div>
    </GlassCard>
  );
}
