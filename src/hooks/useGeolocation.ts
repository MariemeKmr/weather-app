import { useState, useEffect } from "react";

interface GeolocationState {
  lat: number | null;
  lon: number | null;
  error: string | null;
  loading: boolean;
}

export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>(() =>
    navigator.geolocation
      ? { lat: null, lon: null, error: null, loading: true }
      : { lat: null, lon: null, error: "Géolocalisation non supportée", loading: false }
  );

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setState({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          error: null,
          loading: false,
        }),
      () =>
        setState({
          lat: null,
          lon: null,
          error: "Localisation refusée, recherchez une ville",
          loading: false,
        }),
      { timeout: 10000, maximumAge: 600000 }
    );
  }, []);

  return state;
}
