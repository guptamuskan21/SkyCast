
import {
  MapPin,
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudDrizzle,
  CloudLightning,
  CloudFog,
} from "lucide-react";

function getWeatherIcon(condition) {
  const icons = {
    Clear: Sun,
    Clouds: Cloud,
    Rain: CloudRain,
    Drizzle: CloudDrizzle,
    Snow: CloudSnow,
    Thunderstorm: CloudLightning,
    Mist: CloudFog,
    Fog: CloudFog,
    Haze: CloudFog,
    Smoke: CloudFog,
  };

  const Icon = icons[condition] || Sun;

  return <Icon className="main-weather-icon" size={110} strokeWidth={1.2} />;
}

function CurrentWeather({ weather, unit = "C" }) {
  if (!weather) return null;

  const condition = weather.weather[0].main;
  const description = weather.weather[0].description;

  const convertTemp = (temp) =>
    unit === "F" ? (temp * 9) / 5 + 32 : temp;

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section className="current-weather">
      <div className="weather-location">
        <MapPin size={18} />
        <span>{weather.name}, {weather.sys.country}</span>
      </div>

      <p className="weather-date">{today}</p>

      <div className="temperature-section">
        <div>
          <h1>{Math.round(convertTemp(weather.main.temp))}°{unit}</h1>
          <p>{condition}</p>
        </div>

        {getWeatherIcon(condition)}
      </div>

      <p className="weather-description">
        {description.charAt(0).toUpperCase() + description.slice(1)}
      </p>

      <div className="temperature-range">
        <span>H: {Math.round(convertTemp(weather.main.temp_max))}°{unit}</span>
        <span>L: {Math.round(convertTemp(weather.main.temp_min))}°{unit}</span>
      </div>
    </section>
  );
}

export default CurrentWeather;
