import { useState } from "react";
import type { MetaFunction } from "react-router";
import cafes from "../data/cafes.json";
import CafeCard, { cityLabel } from "../components/CafeCard";
import type { Cafe } from "../data/types";

export const meta: MetaFunction = () => [
  { title: "Daftar kafe — Vibe From Cafe" },
  {
    name: "description",
    content:
      "Cari kafe untuk kerja dan ngopi bareng berdasarkan ulasan teman-teman VFC.",
  },
];

type FilterKey =
  | "has_ac"
  | "has_prayer_room"
  | "has_power_outlets"
  | "quiet_vibes"
  | "has_private_room"
  | "has_kids_area";

const filters: { key: FilterKey; label: string }[] = [
  { key: "has_ac", label: "AC" },
  { key: "has_prayer_room", label: "Musala" },
  { key: "has_power_outlets", label: "Colokan" },
  { key: "quiet_vibes", label: "Suasana tenang" },
  { key: "has_private_room", label: "Ruang pribadi" },
  { key: "has_kids_area", label: "Area bermain anak" },
];

const cities = [...new Set(cafes.map((cafe) => cafe.chapter))].sort();

export default function CafesIndex() {
  const [activeFilters, setActiveFilters] = useState<Set<FilterKey>>(new Set());
  const [cityFilter, setCityFilter] = useState<string>("all");

  function resetFilters() {
    setActiveFilters(new Set());
    setCityFilter("all");
  }

  function toggleFilter(key: FilterKey) {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  }

  const allCafes = cafes as Cafe[];
  const filteredCafes = allCafes.filter((cafe) => {
    if (cityFilter !== "all" && cafe.chapter !== cityFilter) return false;
    for (const key of activeFilters) {
      if (!cafe[key]) return false;
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h1 className="page-title">Daftar kafe</h1>
        <p className="font-mono text-sm text-vfc-muted" aria-live="polite">
          {filteredCafes.length} dari {cafes.length} kafe · Wi-Fi: ↓ unduh ↑
          unggah
        </p>
      </header>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap items-center gap-2 bg-vfc-yellow p-4 text-vfc-black">
        {/* City filter */}
        <select
          value={cityFilter}
          aria-label="Kota"
          onChange={(e) => setCityFilter(e.target.value)}
          className="min-h-11 border px-3 font-semibold"
        >
          <option value="all">Semua kota</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {cityLabel(city)}
            </option>
          ))}
        </select>

        {/* Amenity filters */}
        {filters.map((f) => (
          <button
            key={f.key}
            aria-pressed={activeFilters.has(f.key)}
            onClick={() => toggleFilter(f.key)}
            className="min-h-11 cursor-pointer border border-vfc-black px-3 font-medium hover:underline aria-pressed:bg-vfc-black aria-pressed:text-white"
          >
            {f.label}
          </button>
        ))}

        {(activeFilters.size > 0 || cityFilter !== "all") && (
          <button
            onClick={resetFilters}
            className="min-h-11 cursor-pointer px-2 underline"
          >
            Atur ulang
          </button>
        )}
      </div>

      {/* Cafe Grid */}
      {filteredCafes.length > 0 ? (
        <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCafes.map((cafe) => (
            <CafeCard key={cafe.slug} cafe={cafe} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-vfc-muted">
          <p className="text-lg mb-2">
            Belum ada kafe yang cocok dengan pilihanmu.
          </p>
          <button
            onClick={resetFilters}
            className="cursor-pointer text-vfc-yellow hover:text-yellow-300 underline text-sm"
          >
            Tampilkan semua kafe
          </button>
        </div>
      )}
    </div>
  );
}
