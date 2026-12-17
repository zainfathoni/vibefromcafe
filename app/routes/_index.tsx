import { Link } from "react-router";
import CafeCard from "../components/CafeCard";
import cafes from "../data/cafes.json";
import { communities } from "../data/chapters";
import type { Cafe } from "../data/types";

const featuredCafes = (cafes as Cafe[])
  .filter((cafe) => cafe.wifi_speed)
  .sort(
    (a, b) => parseFloat(b.wifi_speed ?? "0") - parseFloat(a.wifi_speed ?? "0"),
  )
  .slice(0, 4);

export default function Home() {
  return (
    <>
      <section className="bg-vfc-yellow text-vfc-black">
        <div className="mx-auto grid max-w-[35rem] items-center gap-10 px-4 py-8 min-[52rem]:max-w-6xl min-[52rem]:grid-cols-[61%_39%] min-[52rem]:gap-0 min-[52rem]:py-16">
          <h1 className="relative font-display text-[clamp(5.4rem,0.25rem+26vw,10rem)] leading-[.85] font-black tracking-[-.035em] uppercase min-[52rem]:text-[clamp(6rem,1rem+15vw,13rem)]">
            Ngopi{" "}
            <img
              src="/logos/vfc/cup.png"
              alt=""
              className="absolute top-[4%] right-[10%] w-[22%] -rotate-12 rounded-full ring-4 ring-vfc-black"
            />
            <br />
            bareng?
          </h1>
          <div className="relative">
            <img
              src="/ngopi-bareng.webp"
              alt="Teman-teman VFC berkumpul di meja panjang di kafe"
              width={1110}
              height={600}
              className="w-full"
            />
            <p className="my-6 max-w-[26rem] text-pretty min-[52rem]:mb-8 min-[52rem]:text-lg">
              “Kamu pakai AI buat apa?” Kalau ngopi bareng Vibe From Cafe, coba
              tanya teman semeja. Siapa tahu kamu pulang bawa ide buat ngajarin
              pecahan atau nulis deskripsi produk.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-semibold max-sm:text-[.94rem]">
              <Link
                to="/join"
                className="bg-vfc-black px-4 py-3.5 text-white hover:underline sm:px-5"
              >
                Gabung VFC →
              </Link>
              <a href="/bancakan/" className="py-3.5 hover:underline">
                Materi Bancakan ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 border-b border-vfc-border px-4 py-12 md:grid-cols-3">
        {[
          [
            "Grup lokal",
            "Cari grup di kotamu buat janjian ngopi.",
            "/chapters",
          ],
          ["Acara VFC", "Lihat kapan dan di mana kami kumpul.", "/events"],
          [
            "Daftar kafe",
            `Cek Wi-Fi dan colokan di ${cafes.length} kafe sebelum berangkat.`,
            "/cafes",
          ],
        ].map(([title, description, to]) => (
          <Link key={to} to={to} className="group">
            <h2 className="section-title text-vfc-yellow group-hover:underline">
              {title} ↗
            </h2>
            <p className="mt-3 text-pretty">{description}</p>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="section-title mb-8">Grup lokal VFC</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Jogja",
              description: "VFC berawal di Jogja pada Februari 2025.",
            },
            ...communities,
          ].map((city) => (
            <Link
              key={city.name}
              to={city.name === "Jogja" ? "/chapters/jogja" : "/chapters"}
              className="group border-t border-vfc-border py-5 hover:border-vfc-yellow"
            >
              <h3 className="mb-2 text-xl font-semibold group-hover:text-vfc-yellow">
                {city.name}
              </h3>
              <p className="text-vfc-muted">{city.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <h2 className="section-title">Kafe dengan Wi-Fi tercepat</h2>
          <Link
            to="/cafes"
            className="font-medium text-vfc-muted hover:text-vfc-yellow"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCafes.map((cafe) => (
            <CafeCard key={cafe.slug} cafe={cafe} />
          ))}
        </div>
      </section>

      <section className="bg-vfc-yellow px-4 py-16 text-center text-vfc-black">
        <h2 className="section-title mb-4 text-balance">
          “Atau ada yang mau sekalian nimbrung juga?”
        </h2>
        <p className="mb-8">
          Itu{" "}
          <Link to="/about" className="underline">
            ajakan pertama Zain di X
          </Link>
          . Sekarang kami janjian lewat WhatsApp.
        </p>
        <Link
          to="/join"
          className="inline-block bg-vfc-black px-8 py-3 font-semibold text-white hover:underline"
        >
          Minta undangan grup
        </Link>
      </section>
    </>
  );
}
