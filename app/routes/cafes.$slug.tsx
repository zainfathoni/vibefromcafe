import { Link } from "react-router";
import { cafeLocation, WifiSpeed } from "../components/CafeCard";
import cafes from "../data/cafes.json";
import type { Cafe } from "../data/types";
import type { Route } from "./+types/cafes.$slug";

export const meta: Route.MetaFunction = ({ data }) => {
  if (!data) {
    return [{ title: "Kafe tidak ditemukan — Vibe From Cafe" }];
  }
  return [
    { title: `${data.cafe.name} — Vibe From Cafe` },
    {
      name: "description",
      content: `${data.cafe.name}, ${cafeLocation(data.cafe)}. Cek kecepatan Wi-Fi, fasilitas, dan harga minuman.`,
    },
  ];
};

export function clientLoader({ params }: Route.ClientLoaderArgs) {
  const cafe = (cafes as Cafe[]).find((c) => c.slug === params.slug);
  if (!cafe) {
    throw new Response("Kafe tidak ditemukan", { status: 404 });
  }
  return { cafe };
}

function Badge({ label, active }: { label: string; active: boolean | null }) {
  if (active === null) return null;
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
        active
          ? "border border-vfc-yellow/30 bg-vfc-yellow/10 text-vfc-yellow"
          : "border border-vfc-border bg-vfc-black text-vfc-muted line-through"
      }`}
    >
      {label}
    </span>
  );
}

function PriceRow({ label, price }: { label: string; price: string | null }) {
  if (!price) return null;
  return (
    <div className="flex justify-between border-b border-vfc-border py-2">
      <span className="text-vfc-muted">{label}</span>
      <span className="font-medium text-vfc-white">{price}</span>
    </div>
  );
}

function isSafeUrl(url: string): boolean {
  try {
    const parsed = new URL(url, "https://placeholder.invalid");
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function safeMapUrl(cafe: Cafe): string | undefined {
  if (cafe.mapUrl && isSafeUrl(cafe.mapUrl)) return cafe.mapUrl;
  if (cafe.map_location?.startsWith("http") && isSafeUrl(cafe.map_location))
    return cafe.map_location;
  return undefined;
}

export default function CafeDetail({ loaderData }: Route.ComponentProps) {
  const { cafe } = loaderData;
  const hasPrices =
    cafe.espresso_price || cafe.cappuccino_price || cafe.americano_price;

  return (
    <div className="max-w-6xl mx-auto grid items-start gap-8 px-4 py-10 lg:grid-cols-2 lg:py-16">
      <header>
        <Link
          to="/cafes"
          className="mb-6 inline-block text-sm text-vfc-muted hover:text-vfc-yellow"
        >
          &larr; Kembali ke daftar kafe
        </Link>

        {cafe.imageUrl && (
          <img
            src={cafe.imageUrl}
            alt={cafe.name}
            className="mb-6 aspect-video w-full object-cover grayscale"
          />
        )}

        <h1 className="page-title mb-2">{cafe.name}</h1>

        <p className="text-lg wrap-anywhere text-vfc-muted">
          {cafeLocation(cafe)}
        </p>
      </header>
      <div className="space-y-6 border-t-4 border-vfc-yellow pt-6">
        {/* Kecepatan Wi-Fi */}
        {cafe.wifi_speed && (
          <div className="border-b border-vfc-border pb-6">
            <h2 className="section-title mb-3">Kecepatan Wi-Fi</h2>
            <WifiSpeed speed={cafe.wifi_speed} />
            <p className="mt-2 text-sm text-vfc-muted">
              ↓ Unduh {cafe.wifi_speed.includes(":") && " · ↑ Unggah"}
            </p>
          </div>
        )}

        {/* Prices */}
        {hasPrices && (
          <div>
            <h2 className="section-title mb-3">Harga minuman</h2>
            <PriceRow label="Espresso" price={cafe.espresso_price} />
            <PriceRow label="Cappuccino" price={cafe.cappuccino_price} />
            <PriceRow label="Americano" price={cafe.americano_price} />
          </div>
        )}

        {/* Amenities */}
        <div>
          <h2 className="section-title mb-3">Fasilitas</h2>
          <div className="flex flex-wrap gap-2">
            <Badge label="Musala" active={cafe.has_prayer_room} />
            <Badge label="Ruang ber-AC" active={cafe.has_ac} />
            <Badge label="Colokan" active={cafe.has_power_outlets} />
            <Badge label="Ruang pribadi" active={cafe.has_private_room} />
            <Badge label="Musik latar" active={cafe.background_music} />
            <Badge label="Suasana tenang" active={cafe.quiet_vibes} />
            <Badge label="Area bermain anak" active={cafe.has_kids_area} />
          </div>
        </div>

        {/* Notes */}
        {cafe.notes && (
          <div className="mb-6 rounded-xl border border-vfc-yellow/40 bg-vfc-surface p-5">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-vfc-yellow">
              Catatan
            </h2>
            <p className="text-vfc-white">{cafe.notes}</p>
          </div>
        )}

        {/* Map Link */}
        {(cafe.mapUrl || cafe.map_location || cafe.chapter !== "unknown") && (
          <a
            href={
              safeMapUrl(cafe) ??
              `https://www.google.com/maps/search/${encodeURIComponent(`${cafe.name} ${cafe.chapter === "unknown" ? cafe.map_location : cafeLocation(cafe)}`)}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-vfc-yellow px-5 py-3 font-semibold text-vfc-black hover:bg-yellow-300"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            Buka di Google Maps
          </a>
        )}
      </div>
    </div>
  );
}
