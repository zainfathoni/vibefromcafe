import { Link } from "react-router";
import type { Cafe } from "../data/types";

export function cityLabel(city: string) {
  return city === "unknown"
    ? "Kota belum tercatat"
    : city.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function cafeLocation(cafe: Cafe) {
  const place = cafe.map_location;
  const city = cityLabel(cafe.chapter);
  if (
    !place ||
    place === "Maps" ||
    place.startsWith("http") ||
    place.toLowerCase() === cafe.name.toLowerCase()
  )
    return city;
  return `${place}, ${city}`;
}

export function WifiSpeed({ speed }: { speed: string }) {
  const [download, upload] = speed.split(":");
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-vfc-yellow">
      <span>
        <span aria-hidden="true">↓ </span>
        <span className="sr-only">Unduh </span>
        {download.trim()} Mbps
      </span>
      {upload && (
        <span>
          <span aria-hidden="true">↑ </span>
          <span className="sr-only">Unggah </span>
          {upload.trim()} Mbps
        </span>
      )}
    </div>
  );
}

export default function CafeCard({ cafe }: { cafe: Cafe }) {
  const amenities = [
    cafe.has_prayer_room && "Musala",
    cafe.has_ac && "AC",
    cafe.has_power_outlets && "Colokan",
    cafe.has_private_room && "Ruang pribadi",
    cafe.quiet_vibes && "Tenang",
    cafe.has_kids_area && "Area bermain anak",
  ].filter(Boolean);

  return (
    <Link
      to={`/cafes/${cafe.slug}`}
      className="group flex min-w-0 flex-col gap-2 border-t border-vfc-border py-5 hover:border-vfc-yellow"
    >
      <h3 className="flex justify-between gap-2 font-display text-2xl leading-tight font-black uppercase group-hover:text-vfc-yellow">
        {cafe.name}
        <span aria-hidden="true" className="font-sans text-lg text-vfc-yellow">
          ↗
        </span>
      </h3>
      <p className="text-sm wrap-anywhere text-vfc-muted">
        {cafeLocation(cafe)}
      </p>
      <div className="mt-auto space-y-2 pt-3">
        {cafe.wifi_speed && <WifiSpeed speed={cafe.wifi_speed} />}
        {amenities.length > 0 && (
          <p className="text-sm text-vfc-muted">{amenities.join(" · ")}</p>
        )}
      </div>
    </Link>
  );
}
