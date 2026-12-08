import { useEffect, useRef, useState } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";

import {
  getCurrentWeather,
  getForecast,
  getWeatherByCoordinates,
  getForecastByCoordinates,
} from "./services/weatherApi";

import "./App.css";

function App() {
  const [city, setCity] = useState(() => {
    return localStorage.getItem("skycast-city") || "Ahmedabad";
  });

  const initialCity = useRef(city);

  const [unit, setUnit] = useState(() => {
    const savedUnit = localStorage.getItem("skycast-unit");
    return savedUnit === "F" ? "F" : "C";
  });
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save temperature unit whenever it changes
  useEffect(() => {
    localStorage.setItem("skycast-unit", unit);
  }, [unit]);

  // Save city whenever it changes
  useEffect(() => {
    localStorage.setItem("skycast-city", city);
  }, [city]);

  // Fetch weather by city name
  async function loadWeather(cityName) {
    try {
      setLoading(true);
      setError("");

      const [currentData, forecastData] = await Promise.all([
        getCurrentWeather(cityName),
        getForecast(cityName),
      ]);

      setWeather(currentData);
      setForecast(forecastData);
      setCity(currentData.name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Fetch weather using current location
  function handleLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const [currentData, forecastData] = await Promise.all([
            getWeatherByCoordinates(latitude, longitude),
            getForecastByCoordinates(latitude, longitude),
          ]);

          setWeather(currentData);
          setForecast(forecastData);
          setCity(currentData.name);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        if (err.code === 1) {
          setError(
            "Location permission denied. Please allow location access."
          );
        } else if (err.code === 2) {
          setError("Your location is currently unavailable.");
        } else {
          setError("Location request timed out. Please try again.");
        }

        setLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000,
      }
    );
  }

  // Load the previously selected city on startup
  useEffect(() => {
    const timer = setTimeout(() => {
      loadWeather(initialCity.current);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      <Navbar unit={unit} onUnitChange={setUnit} />

      <main className="weather-dashboard">
       <SearchBar
          onSearch={loadWeather}
          onLocation={handleLocation}
          loading={loading}
      />

        {loading && (
          <p className="status-message">Loading weather...</p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && weather && forecast && (
          <>
            <CurrentWeather weather={weather} unit={unit} />
            <WeatherDetails weather={weather} unit={unit} />
            <HourlyForecast forecast={forecast} unit={unit} />
            <WeeklyForecast forecast={forecast} unit={unit} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
