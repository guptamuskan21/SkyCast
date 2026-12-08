
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from "lucide-react";

function getIcon(condition) {
  const icons = {
    Clear: Sun,
    Clouds: Cloud,
    Rain: CloudRain,
    Drizzle: CloudRain,
    Snow: CloudSnow,
    Thunderstorm: CloudLightning,
  };

  const Icon = icons[condition] || Sun;
  return <Icon size={30} />;
}

function HourlyForecast({ forecast, unit = "C" }) {
  if (!forecast?.list?.length) return null;

  const hours = forecast.list.slice(0, 8);

  const convertTemp = (temp) =>
    unit === "F" ? (temp * 9) / 5 + 32 : temp;

  return (
    <section className="forecast-section">
      <h2>3-Hour Forecast</h2>

      <div className="hourly-list">
        {hours.map((hour) => {
          const time = new Date(hour.dt * 1000);

          return (
            <div className="hour-card" key={hour.dt}>
              <p>
                {time.toLocaleTimeString("en-IN", {
                  hour: "numeric",
                  hour12: true,
                })}
              </p>

              {getIcon(hour.weather[0].main)}

              <h3>
                {Math.round(convertTemp(hour.main.temp))}°{unit}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HourlyForecast;
