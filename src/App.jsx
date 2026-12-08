
import { useEffect, useState } from "react";

import Header from "./components/Header";
import CurrentWeather from "./components/CurrentWeather";
import WeatherDetails from "./components/WeatherDetails";
import HourlyForecast from "./components/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast";
import {
  getWeather,
  getWeatherByCoordinates,
} from "./services/weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchWeather(city) {
    setLoading(true);
    setError("");

    try {
      const data = await getWeather(city);
      setWeather(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }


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

        const data = await getWeatherByCoordinates(
          latitude,
          longitude
        );

        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    (err) => {
      setError(
        err.code === 1
          ? "Location permission was denied."
          : "Unable to detect your location."
      );
      setLoading(false);
    }
  );
}


  useEffect(() => {
    fetchWeather("London");
  }, []);

  return (
    <main className="min-h-screen bg-[#080e1c] px-4 py-6 text-white md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <Header
          onSearch={fetchWeather}
          onLocation={handleLocation}
          loading={loading}
        />

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading && !weather ? (
          <div className="flex min-h-[400px] items-center justify-center text-slate-400">
            Loading weather...
          </div>
        ) : weather ? (
          <div className="space-y-6">

            <section className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <CurrentWeather
                  weather={weather}
                  loading={loading}
                />
              </div>

              <WeatherDetails
                current={weather.current}
              />
            </section>

            <HourlyForecast
              hourly={weather.hourly}
              daily={weather.daily}
            />

            <WeeklyForecast
              daily={weather.daily}
            />

            <footer className="flex flex-col justify-between gap-2 py-5 text-center text-xs text-slate-500 md:flex-row md:text-left">
              <p>SkyCast Weather Dashboard</p>
              <p>Weather data provided by Open-Meteo</p>
            </footer>

          </div>
        ) : null}
      </div>
    </main>
  );
}

export default App;
