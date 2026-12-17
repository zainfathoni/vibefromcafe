import { Link } from "react-router";
import type { MetaFunction } from "react-router";
import cafes from "../data/cafes.json";
import CafeCard from "../components/CafeCard";
import type { Cafe } from "../data/types";

export const meta: MetaFunction = () => [
  { title: "VFC Jogja — Komunitas Yogyakarta" },
  {
    name: "description",
    content:
      "Kenalan dengan komunitas pertama VFC di Jogja dan cari kafe untuk ngopi bareng.",
  },
];

export default function ChapterJogja() {
  const jogjaCafes = (cafes as Cafe[]).filter((c) => c.chapter === "jogja");
  const topCafes = [...jogjaCafes]
    .filter((c) => c.wifi_speed)
    .sort((a, b) => {
      const speedA = parseFloat((a.wifi_speed ?? "0").split(":")[0]);
      const speedB = parseFloat((b.wifi_speed ?? "0").split(":")[0]);
      return speedB - speedA;
    })
    .slice(0, 6);

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <Link
          to="/chapters"
          className="mb-6 inline-block text-sm text-vfc-muted hover:text-vfc-yellow"
        >
          &larr; Semua komunitas
        </Link>

        {/* Intro */}
        <div className="mb-12 grid items-center gap-6 lg:grid-cols-2">
          <img
            src="/bancakan/assets/jogja-meet.jpg"
            alt="Teman-teman VFC ngopi bareng di Jogja"
            width={1080}
            height={608}
            className="w-full grayscale lg:order-last"
          />
          <div>
            <h1 className="page-title mb-4">
              VFC Jogja
            </h1>
            <p className="max-w-2xl text-lg text-pretty text-vfc-muted">
              Di Jogja, kami sering janjian di kafe. Kadang sambil kerja,
              kadang cuma ngobrol sampai lupa waktu. Punya kafe langganan?
              Ajak kami ke sana, dong.
            </p>
          </div>
        </div>

        {/* Top Cafes */}
        <div className="mb-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="section-title">
              Kafe dengan Wi-Fi tercepat di Jogja
            </h2>
            <Link
              to="/cafes"
              className="text-sm font-medium text-vfc-muted hover:text-vfc-yellow"
            >
              Lihat semua &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topCafes.map((cafe) => (
              <CafeCard key={cafe.slug} cafe={cafe} />
            ))}
          </div>
        </div>

        {/* Join CTA */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-6 bg-vfc-yellow p-8 text-vfc-black">
          <h2 className="section-title">Gabung VFC Jogja</h2>
          <p className="max-w-md text-pretty">
            Coba tanya di grup WhatsApp, “Ada yang mau ngopi sore ini?”
          </p>
          <Link
            to="/join"
            className="bg-vfc-black px-8 py-3 font-semibold text-white hover:underline"
          >
            Gabung komunitas
          </Link>
        </div>
      </div>
    </div>
  );
}
