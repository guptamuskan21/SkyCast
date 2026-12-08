const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;


const BASE_URL = "https://api.openweathermap.org/data/2.5";

async function fetchWeather(endpoint) {
  if (!API_KEY) {
    throw new Error("Weather API key is missing. Check your .env file.");
  }

  const response = await fetch(`${BASE_URL}/${endpoint}`);

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("Invalid API key or API key not activated yet.");
    }

    if (response.status === 404) {
      throw new Error("City not found. Please check the city name.");
    }

    throw new Error("Unable to fetch weather data. Please try again.");
  }

  return response.json();
}

export async function getCurrentWeather(city) {
  return fetchWeather(
    `weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );
}

export async function getForecast(city) {
  return fetchWeather(
    `forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );
}

export async function getWeatherByCoordinates(lat, lon) {
  return fetchWeather(
    `weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
}

export async function getForecastByCoordinates(lat, lon) {
  return fetchWeather(
    `forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );
}