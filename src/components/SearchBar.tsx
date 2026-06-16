import { useState } from "react";

interface Props {
  onSearch: (city: string) => void;
  onGeolocate: () => void;
}

export default function SearchBar({ onSearch, onGeolocate }: Props) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  return (
    <form className="search-row" onSubmit={handleSubmit}>
      <input
        className="search-input"
        placeholder="Rechercher une ville..."
        value={value}
        onChange={e => setValue(e.target.value)}
      />
      <button type="submit" className="btn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
        Rechercher
      </button>
      <button type="button" className="btn" onClick={onGeolocate} title="Ma position">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
          <path d="M12 7a5 5 0 1 0 5 5"/>
        </svg>
      </button>
    </form>
  );
}