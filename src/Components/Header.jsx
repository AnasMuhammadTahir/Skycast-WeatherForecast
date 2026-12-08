
import { useState } from "react";
import { Search, Sun, Navigation } from "lucide-react";

export default function Header({
  onSearch,
  loading,
  onLocation,
}) {
  const [city, setCity] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city);
    setCity("");
  }

  return (
    <header className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
      <div>
        <div className="mb-2 flex items-center gap-2">
          <div className="rounded-xl bg-blue-500 p-2">
            <Sun size={23} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight">
            Sky<span className="text-blue-400">Cast</span>
          </h1>
        </div>

        <p className="text-sm text-slate-400">
          Your personal weather dashboard
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md items-center gap-2 rounded-2xl border border-slate-700 bg-[#111b2d] p-2"
      >
        <Search className="ml-2 text-slate-400" size={20} />

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search a city..."
          className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-slate-500"
        />

        <button
          type="submit"
          disabled={loading || !city.trim()}
          className="rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-semibold transition hover:bg-blue-600 disabled:opacity-50"
        >
          Search
        </button>

        <button
          type="button"
          onClick={onLocation}
          disabled={loading}
          title="Use my location"
          className="rounded-xl bg-slate-700 p-3 text-blue-300 transition hover:bg-slate-600 disabled:opacity-50"
        >
          <Navigation size={18} />
        </button>

        
      </form>
    </header>
  );
}
