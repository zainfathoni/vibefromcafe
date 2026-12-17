import { Link, type MetaFunction } from "react-router";

export const meta: MetaFunction = () => [
  { title: "Tentang — Vibe From Cafe" },
  {
    name: "description",
    content:
      "VFC bermula waktu Zain mencari kafe buat kerja di Jogja dan mengajak orang lain ikut nimbrung.",
  },
];

export default function About() {
  return (
    <>
      <header className="bg-vfc-yellow text-vfc-black">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <h1 className="mb-5 font-mono text-sm uppercase tracking-widest">
              Tentang Vibe From Cafe
            </h1>
            <blockquote className="page-title text-vfc-black">
              “Atau ada yang mau sekalian nimbrung juga?”
            </blockquote>
            <a
              className="mt-6 inline-block font-semibold underline underline-offset-4"
              href="https://x.com/zainfathoni/status/1889837588250579013"
            >
              Zain Fathoni di X, 13 Februari 2025 ↗
            </a>
          </div>
          <a
            href="https://x.com/zainfathoni/status/1890002062207009101"
            className="group bg-vfc-black p-2 text-white lg:rotate-2"
          >
            <img
              src="/ngopi-pertama.webp"
              width={764}
              height={428}
              className="w-full grayscale"
              alt="Empat foto dari pertemuan pertama VFC di Jogja"
            />
            <p className="px-2 pt-3 pb-1 font-mono text-sm group-hover:underline">
              Ngopi pertama di Jogja ↗
            </p>
          </a>
        </div>
      </header>
      <article className="mx-auto max-w-6xl px-4 py-4">
        <section className="story">
          <h2 className="section-title">Mulanya cuma cari kafe</h2>
          <div>
            <p>
              Pagi itu, Zain mau kerja dari kafe di Jogja. Dia minta rekomendasi
              di X, lalu sekalian ngajak orang lain ikut. Hari itu juga kami
              ketemu.
            </p>
            <p>
              Begitu grup WhatsApp Jogja punya 100 anggota, kami{" "}
              <a href="https://www.threads.com/@zain.fathoni/post/DVu5uUWEcJP">
                bikin situs ini
              </a>
              . Sekarang kalau mau cari{" "}
              <Link to="/cafes">kafe yang Wi-Fi-nya kencang</Link>, kamu nggak
              perlu bongkar riwayat obrolan grup.
            </p>
          </div>
        </section>
        <section className="story">
          <h2 className="section-title">Baru pertama ikut?</h2>
          <div>
            <p>
              Langsung duduk bareng saja. Kalau lagi pakai AI buat nulis surat
              lamaran dan hasilnya terasa kaku, coba baca bareng teman semeja.
              Bagian mana yang paling nggak mirip kamu?
            </p>
            <p>
              Sesekali kami mengundang pembicara, seperti waktu{" "}
              <a href="https://x.com/zainfathoni/status/2130198465187872875">
                Harness Battle di Road to Bancakan
              </a>
              . Biasanya kami langsung ngobrol. Kamu nggak perlu menyiapkan
              materi.
            </p>
            <Link to="/join" className="font-semibold text-vfc-yellow">
              Gabung VFC →
            </Link>
          </div>
        </section>
        <section className="story">
          <h2 className="section-title">Hubungi kami</h2>
          <div>
            <p>
              Kalau timmu butuh pelatihan AI atau ingin menghubungkan AI ke
              sistem yang sudah dipakai, ceritakan dulu pekerjaan yang ingin
              kalian permudah.
            </p>
            <div className="flex flex-wrap gap-5">
              <a href="https://x.com/vibefromcafe">X ↗</a>
              <a href="https://instagram.com/vibefromcafe">Instagram ↗</a>
              <a href="https://github.com/vibefromcafe">GitHub ↗</a>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
