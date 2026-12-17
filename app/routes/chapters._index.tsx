import { Link, type MetaFunction } from "react-router";
import cafes from "../data/cafes.json";
import { communities } from "../data/chapters";

export const meta: MetaFunction = () => [
  { title: "Komunitas — Vibe From Cafe" },
  {
    name: "description",
    content:
      "Cari grup VFC di Jogja, Solo, Bandung, Surabaya–Malang, Jabodetabek, atau Kuala Lumpur.",
  },
];

export default function Chapters() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="page-title">Komunitas</h1>
        <p className="max-w-md text-pretty text-vfc-muted">
          Cari teman ngopi di kotamu. Kalau belum ada yang ngajak ketemu, kamu
          juga boleh mulai duluan.
        </p>
      </header>
      <div className="my-8 grid grid-cols-2 gap-2 md:grid-cols-[1.4fr_1fr_1fr]">
        {[
          ["jogja-meet", "Jogja"],
          ["surabaya-malang", "Surabaya–Malang"],
          ["jabodetabek", "Jakarta"],
        ].map(([file, label]) => (
          <figure key={file} className="first:col-span-2 md:first:col-span-1">
            <img
              className="aspect-[1.5] w-full object-cover grayscale md:h-60"
              src={`/bancakan/assets/${file}.jpg`}
              alt={`Teman-teman VFC ngopi bareng di ${label}`}
            />
            <figcaption className="w-fit bg-vfc-yellow px-2 py-1 font-mono text-xs font-semibold text-black uppercase sm:text-sm">
              {label}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="divide-y divide-vfc-border border-y border-vfc-border">
        {[
          {
            name: "Jogja",
            description: `Grup pertama VFC. Teman-teman di Jogja sudah mengulas ${cafes.filter((cafe) => cafe.chapter === "jogja").length} kafe.`,
          },
          ...communities,
        ].map((city) => (
          <Link
            key={city.name}
            to={city.name === "Jogja" ? "/chapters/jogja" : "/join"}
            className="group grid items-center gap-3 py-6 md:grid-cols-[1fr_1.5fr_auto] md:gap-8"
          >
            <h2 className="section-title group-hover:text-vfc-yellow">
              {city.name}
            </h2>
            <p className="text-pretty text-vfc-muted">{city.description}</p>
            <span className="font-semibold text-vfc-yellow group-hover:underline">
              {city.name === "Jogja" ? "Jelajahi Jogja" : "Gabung VFC"} →
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-sm text-vfc-muted">
        Terakhir kami cek pada 16 Desember 2026.
      </p>
    </div>
  );
}
