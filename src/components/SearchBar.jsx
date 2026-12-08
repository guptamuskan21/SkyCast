
import { useState } from "react";
import { Search, MapPin } from "lucide-react";

function SearchBar({ onSearch, onLocation, loading }) {
  const [city, setCity] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedCity = city.trim();
    if (!trimmedCity || loading) return;

    onSearch(trimmedCity);
    setCity("");
  }

  return (
    <div className="search-section">
      <form className="search-box" onSubmit={handleSubmit}>
        <Search size={20} />

        <input
          type="text"
          placeholder="Search for a city..."
          aria-label="Search for a city"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          disabled={loading}
        />

        <button type="submit" disabled={loading || !city.trim()}>
          {loading ? "Loading..." : "Search"}
        </button>
      </form>

      <button
        className="location-button"
        type="button"
        onClick={onLocation}
        disabled={loading}
      >
        <MapPin size={18} />
        {loading ? "Please wait..." : "Use my location"}
      </button>
    </div>
  );
}

export default SearchBar;
