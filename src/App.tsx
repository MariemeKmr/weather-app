import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";
import SunInfo from "./components/SunInfo";
import AirQuality from "./components/AirQuality";
import { useGeolocation } from "./hooks/useGeolocation";
import { useWeather } from "./hooks/useWeather";

const SKY = [
  { h: 0,  bg: ["#060910", "#0a0f1a", "#0d1020"] },
  { h: 5,  bg: ["#0d1a3a", "#1a2550", "#2a1a4a"] },
  { h: 6,  bg: ["#1a2a5a", "#4B2E4F", "#7a4a30"] },
  { h: 7,  bg: ["#1B3A6B", "#2a4a80", "#4B2E4F"] },
  { h: 9,  bg: ["#1e4a80", "#2a60a0", "#1B3A6B"] },
  { h: 12, bg: ["#1a4070", "#2255a0", "#3a70c0"] },
  { h: 15, bg: ["#1B3A6B", "#2a4a80", "#4B2E4F"] },
  { h: 18, bg: ["#2a2060", "#4B2E4F", "#6a3a2a"] },
  { h: 19, bg: ["#1a1040", "#2a1a4a", "#3a1020"] },
  { h: 21, bg: ["#0d1020", "#12152e", "#0a0f1a"] },
  { h: 23, bg: ["#060910", "#0a0f1a", "#0d1020"] },
];

const ORBS = [
  { h: 0,  o1: "rgba(10,15,40,0.9)",    o2: "rgba(30,20,60,0.7)",    o3: "rgba(20,10,50,0.5)"  },
  { h: 6,  o1: "rgba(255,160,80,0.4)",  o2: "rgba(75,46,79,0.7)",    o3: "rgba(255,100,50,0.3)"},
  { h: 8,  o1: "rgba(135,206,235,0.35)",o2: "rgba(75,46,79,0.45)",   o3: "rgba(91,184,245,0.2)"},
  { h: 12, o1: "rgba(160,220,255,0.4)", o2: "rgba(75,46,79,0.3)",    o3: "rgba(135,206,235,0.25)"},
  { h: 15, o1: "rgba(135,206,235,0.3)", o2: "rgba(75,46,79,0.45)",   o3: "rgba(91,184,245,0.2)"},
  { h: 18, o1: "rgba(255,120,60,0.45)", o2: "rgba(75,46,79,0.7)",    o3: "rgba(255,80,40,0.3)" },
  { h: 21, o1: "rgba(30,40,100,0.6)",   o2: "rgba(40,20,60,0.7)",    o3: "rgba(20,15,60,0.4)"  },
];

function getSkyConfig(hour: number) {
  const bg = SKY.reduce((a, x) => hour >= x.h ? x : a, SKY[0]);
  const orb = ORBS.reduce((a, x) => hour >= x.h ? x : a, ORBS[0]);
  return { bg, orb };
}

function getAccent(hour: number): string {
  if (hour >= 9 && hour < 17) return "#EAF6FF";
  return "#87CEEB";
}

export default function App() {
  const [, setSearchCity] = useState("");
  const [activeCity, setActiveCity] = useState("");
  const [useGeo, setUseGeo] = useState(true);
  const [hour, setHour] = useState(() => new Date().getHours());

  const { lat, lon, error: geoError, loading: geoLoading } = useGeolocation();

  const geoFailed = !geoLoading && (geoError !== null || lat === null || lon === null);
  const queryCity = useGeo ? (geoFailed ? "Dakar" : "") : activeCity;
  const queryLat = useGeo && !geoFailed ? lat : null;
  const queryLon = useGeo && !geoFailed ? lon : null;

  const { weather, forecast, airQuality, loading, error } = useWeather(queryCity, queryLat, queryLon);

  useEffect(() => {
    const interval = setInterval(() => setHour(new Date().getHours()), 60000);
    return () => clearInterval(interval);
  }, []);

  const { bg, orb } = getSkyConfig(hour);
  const bgStyle = { background: `linear-gradient(135deg, ${bg.bg[0]} 0%, ${bg.bg[1]} 50%, ${bg.bg[2]} 100%)` };
  const orb1Style = { background: `radial-gradient(circle, ${orb.o1} 0%, transparent 70%)` };
  const orb2Style = { background: `radial-gradient(circle, ${orb.o2} 0%, transparent 70%)` };
  const orb3Style = { background: `radial-gradient(circle, ${orb.o3} 0%, transparent 70%)` };
  const accent = getAccent(hour);

  const handleSearch = (city: string) => {
    setActiveCity(city);
    setSearchCity(city);
    setUseGeo(false);
  };

  const handleGeolocate = () => {
    setUseGeo(true);
    setSearchCity("");
    setActiveCity("");
  };

  return (
    <div className="app" style={bgStyle}>
      <div className="orb orb-1" style={orb1Style} />
      <div className="orb orb-2" style={orb2Style} />
      <div className="orb orb-3" style={orb3Style} />

      <div className="container">
        <header className="brand" style={{ ["--brand-accent" as string]: accent } as React.CSSProperties}>
          <svg className="brand-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
          </svg>
          <div>
            <div className="brand-name">MySky<span className="brand-accent">Moment</span></div>
            <div className="brand-tag">Votre météo en temps réel</div>
          </div>
        </header>

        <SearchBar onSearch={handleSearch} onGeolocate={handleGeolocate} />

        {loading && (
          <div className="loading">
            <svg className="loading-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
            </svg>
            <span className="loading-text">Chargement des données météo...</span>
          </div>
        )}

        {error && <div className="error-msg">{error}</div>}

        {!loading && weather && (
          <>
            <CurrentWeather data={weather} hour={hour} />
            <div className="bottom-grid">
              <Forecast data={forecast} />
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <SunInfo data={weather} />
                {airQuality && <AirQuality data={airQuality} />}
              </div>
            </div>
          </>
        )}

        <div className="footer">© 2026 MySkyMoment - Marième KAMARA</div>
      </div>
    </div>
  );
}