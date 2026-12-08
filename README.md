# SkyCast — Weather Dashboard

SkyCast is a responsive weather dashboard built with React.js and the OpenWeatherMap API. It allows users to search for cities, view current weather conditions, access location-based weather information, and explore upcoming forecasts through a clean, responsive interface.

**Live Demo:** [Visit SkyCast](https://skycast-one-puce.vercel.app/)


## Features

- **Live Weather:** View current temperature, weather conditions, and daily high/low temperatures.
- **City Search:** Search for weather information by city name.
- **Current Location:** Get weather information using your device's location.
- **3-Hour Forecast:** View upcoming weather conditions at 3-hour intervals.
- **5-Day Forecast:** View forecast summaries for the next five days.
- **Temperature Conversion:** Switch between Celsius and Fahrenheit.
- **Persistent Preferences:** Remembers your selected city and temperature unit using local storage.
- **Responsive Design:** Optimized for desktop, tablet, and mobile screens.
- **Error Handling:** Displays loading indicators and helpful error messages.

## Tech Stack

- **Frontend:** React.js, JavaScript, HTML5, CSS3
- **Build Tool:** Vite
- **Weather API:** OpenWeatherMap API
- **Icons:** Lucide React
- **Deployment:** Vercel

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/guptamuskan21/SkyCast.git
cd SkyCast
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the API key

Create a `.env` file in the project root directory:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
```

Get an API key from [OpenWeatherMap](https://openweathermap.org/api).

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Build for production

```bash
npm run build
```

## API Information

SkyCast uses the OpenWeatherMap API to retrieve:

- Current weather data
- 5-day forecast data

The forecast API provides data at 3-hour intervals.

## Project Structure

```text
SkyCast/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CurrentWeather.jsx
│   │   ├── WeatherDetails.jsx
│   │   ├── HourlyForecast.jsx
│   │   └── WeeklyForecast.jsx
│   ├── services/
│   │   └── weatherApi.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_OPENWEATHER_API_KEY` | OpenWeatherMap API key |

**Important:** Never commit your actual `.env` file or API key to GitHub. Vite variables prefixed with `VITE_` are exposed to the browser, so this key is not a server-side secret.

## Author

**Muskan**

GitHub: https://github.com/guptamuskan21

---

Built as a React.js portfolio project.