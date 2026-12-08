
import {
  Thermometer,
  Droplets,
  Wind,
  Eye,
  Gauge,
} from "lucide-react";

function WeatherDetails({ weather, unit = "C" }) {
  if (!weather) return null;

  const convertTemp = (temp) =>
    unit === "F" ? (temp * 9) / 5 + 32 : temp;

  const details = [
    {
      label: "Feels Like",
      value: `${Math.round(convertTemp(weather.main.feels_like))}°${unit}`,
      icon: Thermometer,
    },
    {
      label: "Humidity",
      value: `${weather.main.humidity}%`,
      icon: Droplets,
    },
    {
      label: "Wind Speed",
      value: `${weather.wind.speed} m/s`,
      icon: Wind,
    },
    {
      label: "Visibility",
      value: `${(weather.visibility / 1000).toFixed(1)} km`,
      icon: Eye,
    },
    {
      label: "Pressure",
      value: `${weather.main.pressure} hPa`,
      icon: Gauge,
    },
  ];

  return (
    <section className="weather-details">
      <h2>Weather Details</h2>

      <div className="details-grid">
        {details.map((detail) => {
          const Icon = detail.icon;

          return (
            <div className="detail-card" key={detail.label}>
              <Icon size={26} />
              <p>{detail.label}</p>
              <h3>{detail.value}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WeatherDetails;
