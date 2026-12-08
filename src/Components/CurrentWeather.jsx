
import { MapPin, Sunrise, Sunset } from "lucide-react";
import WeatherIcon from "./WeatherIcon";

export default function CurrentWeather({ weather, loading }) {
  if (!weather) return null;

  const { current, daily, place } = weather;

  return (
    <section className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 p-7 shadow-xl shadow-blue-950/20 md:p-10">
      
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

      <div className="relative flex flex-wrap justify-between gap-6">
        <div>
          <div className="mb-3 flex items-center gap-2 text-blue-100">
            <MapPin size={17} />
            <span className="text-sm">
              {place.name}, {place.country}
            </span>
          </div>

          <p className="text-sm text-blue-200">
            Current Weather
          </p>

          <h2 className="mt-2 text-7xl font-bold tracking-tight md:text-8xl">
            {Math.round(current.temperature_2m)}°
          </h2>

          <p className="mt-3 text-xl font-medium">
            {weather.current.weather_code === 0
              ? "Clear sky"
              : "Current conditions"}
          </p>

          <p className="mt-2 text-sm text-blue-200">
            H: {Math.round(daily.temperature_2m_max[0])}°
            <span className="mx-2">•</span>
            L: {Math.round(daily.temperature_2m_min[0])}°
          </p>
        </div>

        <div className="flex items-center justify-center">
          <WeatherIcon
            code={current.weather_code}
            size={120}
            className="mr-8 text-yellow-200"
          />
        </div>
      </div>

      <div className="relative mt-10 flex flex-wrap items-center gap-6 border-t border-white/20 pt-5 text-sm text-blue-100">
        <div className="flex items-center gap-2">
          <Sunrise size={19} />
          Sunrise: {daily.sunrise[0].split("T")[1]}
        </div>

        <div className="flex items-center gap-2">
          <Sunset size={19} />
          Sunset: {daily.sunset[0].split("T")[1]}
        </div>
      </div>

      {loading && (
        <p className="absolute right-5 top-5 text-xs text-blue-100">
          Updating...
        </p>
      )}
    </section>
  );
}
