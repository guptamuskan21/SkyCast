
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
  return <Icon size={28} />;
}

function WeeklyForecast({ forecast, unit = "C" }) {
  if (!forecast?.list?.length) return null;

  const convertTemp = (temp) =>
    unit === "F" ? (temp * 9) / 5 + 32 : temp;

  const dailyData = {};

  forecast.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const dateKey = date.toLocaleDateString("en-CA");

    if (!dailyData[dateKey]) {
      dailyData[dateKey] = [];
    }

    dailyData[dateKey].push(item);
  });

  const days = Object.entries(dailyData).slice(0, 5);

  return (
    <section className="forecast-section">
      <h2>5-Day Forecast</h2>

      <div className="weekly-list">
        {days.map(([dateKey, entries]) => {
          const middayEntry =
            entries.find(
              (item) => new Date(item.dt * 1000).getHours() >= 12
            ) || entries[0];

          const date = new Date(`${dateKey}T12:00:00`);

          const temperatures = entries.map((item) => item.main.temp);

          const maxTemp = Math.round(convertTemp(Math.max(...temperatures)));
          const minTemp = Math.round(convertTemp(Math.min(...temperatures)));

          return (
            <div className="weekly-card" key={dateKey}>
              <h3>
                {date.toLocaleDateString("en-IN", {
                  weekday: "long",
                })}
              </h3>

              <div className="weekly-condition">
                {getIcon(middayEntry.weather[0].main)}
                <span>{middayEntry.weather[0].description}</span>
              </div>

              <p>{maxTemp}°{unit} / {minTemp}°{unit}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default WeeklyForecast;
