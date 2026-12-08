
import {
  Eye,
  Droplets,
  Wind,
  CloudRain,
} from "lucide-react";

export default function WeatherDetails({ current }) {
  const stats = [
    {
      title: "Feels Like",
      value: `${Math.round(current.apparent_temperature)}°C`,
      icon: Eye,
      description: "How it feels outside",
    },
    {
      title: "Humidity",
      value: `${current.relative_humidity_2m}%`,
      icon: Droplets,
      description: "Relative humidity",
    },
    {
      title: "Wind Speed",
      value: `${current.wind_speed_10m} km/h`,
      icon: Wind,
      description: "Current wind speed",
    },
    {
      title: "Precipitation",
      value: `${current.precipitation} mm`,
      icon: CloudRain,
      description: "Current precipitation",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-700/70 bg-[#111b2d] p-6">
      <h3 className="mb-6 text-lg font-semibold">
        Weather Details
      </h3>

      <div className="space-y-6">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <Icon size={21} />
                </div>

                <div>
                  <p className="text-sm font-medium">
                    {stat.title}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {stat.description}
                  </p>
                </div>
              </div>

              <p className="text-lg font-bold">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
