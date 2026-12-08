
import WeatherIcon from "./WeatherIcon";

function getDay(date, index) {
  if (index === 0) return "Today";

  return new Date(date + "T12:00:00").toLocaleDateString(
    "en-US",
    { weekday: "long" }
  );
}

export default function WeeklyForecast({ daily }) {
  return (
    <section className="rounded-3xl border border-slate-700/70 bg-[#111b2d] p-6 md:p-8">
      <div className="mb-7">
        <h3 className="text-lg font-semibold">
          7-Day Forecast
        </h3>

        <p className="mt-1 text-sm text-slate-400">
          Weather outlook for the next seven days
        </p>
      </div>

      <div className="space-y-2">
        {daily.time.map((date, index) => {
          return (
            <div
              key={date}
              className="grid grid-cols-4 items-center gap-3 rounded-xl px-3 py-4 transition hover:bg-[#17243a] md:grid-cols-5 md:px-5"
            >
              <p className="text-sm font-medium">
                {getDay(date, index)}
              </p>

              <div className="flex items-center gap-2 text-slate-300">
                <WeatherIcon
                  code={daily.weather_code[index]}
                  size={23}
                  className="text-yellow-300"
                />

                <span className="hidden text-xs text-slate-400 md:block">
                  Weather
                </span>
              </div>

              <p className="hidden text-center text-xs text-slate-400 md:block">
                UV {daily.uv_index_max[index]}
              </p>

              <div className="col-span-2 flex items-center justify-end gap-3">
                <span className="text-sm font-semibold">
                  {Math.round(daily.temperature_2m_max[index])}°
                </span>

                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-700 md:w-24">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-400 to-yellow-400"
                    style={{
                      width: `${Math.max(
                        10,
                        Math.min(
                          100,
                          ((daily.temperature_2m_max[index] + 10) / 50) * 100
                        )
                      )}%`,
                    }}
                  />
                </div>

                <span className="text-sm text-slate-400">
                  {Math.round(daily.temperature_2m_min[index])}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
