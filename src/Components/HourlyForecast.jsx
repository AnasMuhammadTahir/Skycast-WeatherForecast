
import WeatherIcon from "./WeatherIcon";

export default function HourlyForecast({ hourly, daily }) {
  const todayHours = hourly.time
    .map((time, index) => ({ time, index }))
    .filter(({ time }) => time.startsWith(daily.time[0]));

  return (
    <section className="rounded-3xl border border-slate-700/70 bg-[#111b2d] p-6 md:p-8">
      <div className="mb-7 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">
            Today's Forecast
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Hourly weather predictions
          </p>
        </div>

        <span className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs text-blue-400">
          Hourly
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-3">
        {todayHours.map(({ time, index }) => (
          <div
            key={time}
            className="min-w-[100px] flex-1 rounded-2xl border border-slate-700/50 bg-[#17243a] p-4 text-center transition hover:border-blue-400/50"
          >
            <p className="text-xs text-slate-400">
              {time.split("T")[1]}
            </p>

            <WeatherIcon
              code={hourly.weather_code[index]}
              size={27}
              className="mx-auto my-4 text-yellow-300"
            />

            <p className="text-lg font-bold">
              {Math.round(hourly.temperature_2m[index])}°
            </p>

            <p className="mt-2 text-xs text-slate-500">
              {hourly.precipitation_probability[index] ?? 0}% rain
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
