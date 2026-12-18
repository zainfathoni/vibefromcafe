// Meja: the home page is a café table seen from above. Every
// object on it opens a page, which slides in as a paper sheet over the table.
import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Cafe } from "../data/types";
import {
  amenities, amenityFilters, BANCAKAN_ID, cafeCities, cafeForEvent, cafeLocation, cafeMapUrl, cafes,
  cityLabel, CupMark, DECK_URL, eventCardProps, eventDate, fastestCafes, FIRST_MEETUP_TWEET, focusResult,
  groupPhotos, groups, HARNESS_TWEET, inviteCopy, isSafeUrl, nextSeedEvent, ORIGIN_TWEET,
  referralSources, resolveEventMapUrl, SITE_THREAD, socials, SOURCE_URL, timeRange, useCafeFilters, useEvents,
  resolveEventImage, useJoin, wifiParts,
} from "./shared";


const cardColors = ["#ffcf0d", "#e8553e", "#3c8d6e", "#2f5fa8", "#f09a3e", "#7a4fa3"];

export function Table({ atTable = false }: { atTable?: boolean }) {
  const next = nextSeedEvent();
  const Title = atTable ? "h1" : "p";
  return (
    <div className="m-table">
      <div className="m-placard">
        <CupMark className="m-logo" />
        <p className="m-brand">Vibe From Cafe</p>
        <Title className="m-title">Ngopi bareng?</Title>
        <p className="m-note">
          Ada kursi kosong di meja kami. Duduk saja, pesan kopi, lalu tanya orang di sebelahmu: “Kamu pakai AI buat apa?”
        </p>
        <p className="m-hint">Ketuk barang di meja buat membukanya.</p>
      </div>

      <Link to="/cafes" className="m-obj m-cupwrap">
        <span className="m-saucer" aria-hidden="true"><span className="m-cup"><span className="m-coffee" /></span></span>
        <span className="m-tag">Daftar kafe · {cafes.length} tempat</span>
      </Link>

      <Link to="/join" className="m-obj m-phonewrap">
        <span className="m-phone" aria-hidden="true">
          <span className="m-screen">
            <span className="m-chat-head">VFC Jogja</span>
            <span className="m-bubble">Ada yang mau ngopi sore ini?</span>
            <span className="m-bubble m-bubble-me">Aku ikut!</span>
            <span className="m-screen-cta">Minta undangan grup</span>
          </span>
        </span>
        <span className="m-tag">Gabung grup WhatsApp</span>
      </Link>

      <Link to={next ? `/events#${next.id}` : "/events"} className="m-obj m-bookwrap">
        <span className="m-book" aria-hidden="true">
          <span className="m-page">
            {next ? (
              <>
                <b>{eventDate(next.date, { weekday: "short", day: "numeric", month: "short" })}</b>
                <span>{next.title}</span>
                <span>Mulai {next.time.replace(":", ".")}</span>
              </>
            ) : <b>Jadwal berikutnya</b>}
          </span>
          <span className="m-page m-page-r"><span>jangan lupa</span><span>bawa teman ☺</span></span>
        </span>
        <span className="m-tag">Agenda acara</span>
      </Link>

      <Link to="/chapters" className="m-obj m-cardswrap">
        <span className="m-cards" aria-hidden="true">
          {groups.map((g, i) => (
            <span key={g.name} className="m-namecard" style={{ ["--i" as string]: i, ["--c" as string]: cardColors[i] }}>
              <small>VFC</small>
              {g.name}
            </span>
          ))}
        </span>
        <span className="m-tag">Grup lokal di {groups.length} kota</span>
      </Link>

      <Link to="/about" className="m-obj m-napkinwrap">
        <span className="m-napkin" aria-hidden="true">“Atau ada yang mau sekalian nimbrung juga?”<small>Zain, Feb 2025</small></span>
        <span className="m-tag">Cerita awal VFC</span>
      </Link>

      <a href={DECK_URL} className="m-obj m-laptopwrap">
        <span className="m-laptop" aria-hidden="true">
          <CupMark className="m-sticker m-sticker-1" />
          <span className="m-sticker m-sticker-2">Bancakan 2026</span>
          <span className="m-sticker m-sticker-3">vibe everything</span>
        </span>
        <span className="m-tag">Materi Bancakan ↗</span>
      </a>

      <span className="m-spoon" aria-hidden="true" />
      <span className="m-sugar" aria-hidden="true">GULA</span>
    </div>
  );
}

/** Site chrome. The home route renders the table itself; other pages open as a sheet over it. */
export function Shell({ home, children }: { home: boolean; children: ReactNode }) {
  return (
    <div className="d-meja">
      {home ? children : (
        <>
          <Table />
          <section className="m-sheet" aria-label="Halaman">
            <Link to="/" className="m-close">← Kembali ke meja</Link>
            <div className="m-sheet-body">{children}</div>
          </section>
        </>
      )}
      <footer className="m-foot">
        {socials.map((s) => <a key={s.label} href={s.href}>{s.label} {s.handle}</a>)}
        <a href={SOURCE_URL}>Kode sumber</a>
        <span>Berawal di Jogja.</span>
      </footer>
    </div>
  );
}

function Wifi({ speed }: { speed: string | null }) {
  if (!speed) return <span className="m-dim">Wi-Fi belum dites</span>;
  const { down, up } = wifiParts(speed);
  return <span className="m-wifi">↓{down}{up && ` ↑${up}`} Mbps</span>;
}

function CafeList({ list }: { list: Cafe[] }) {
  return (
    <ul className="m-menu">
      {list.map((cafe) => (
        <li key={cafe.slug}>
          <Link to={`/cafes/${cafe.slug}`}>
            <span><b>{cafe.name}</b><small>{cafeLocation(cafe)}</small></span>
            <Wifi speed={cafe.wifi_speed} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Cafes() {
  const f = useCafeFilters();
  return (
    <>
      <p className="m-kicker">Menu tempat</p>
      <h1 className="m-h1">Kafe yang sudah kami coba</h1>
      <p className="m-lead">Teman-teman mencatat kecepatan Wi-Fi, colokan, musala, dan harga kopi supaya kamu nggak perlu tanya ulang di grup.</p>
      <div className="m-filters">
        <select value={f.city} aria-label="Kota" onChange={(e) => f.setCity(e.target.value)}>
          <option value="all">Semua kota</option>
          {cafeCities.map((c) => <option key={c} value={c}>{cityLabel(c)}</option>)}
        </select>
        {amenityFilters.map((a) => <button key={a.key} aria-pressed={f.active.has(a.key)} onClick={() => f.toggle(a.key)}>{a.label}</button>)}
        {f.dirty && <button className="m-text" onClick={f.reset}>Atur ulang</button>}
      </div>
      <p className="m-dim" aria-live="polite">{f.results.length} dari {cafes.length} kafe · ↓ unduh ↑ unggah</p>
      {f.results.length ? <CafeList list={f.results} /> : (
        <p>Belum ada kafe yang cocok dengan pilihanmu. <button className="m-text" onClick={f.reset}>Tampilkan semua kafe</button></p>
      )}
    </>
  );
}

export function Cafe({ cafe }: { cafe: Cafe }) {
  const prices = [["Espresso", cafe.espresso_price], ["Cappuccino", cafe.cappuccino_price], ["Americano", cafe.americano_price]].filter(([, p]) => p);
  return (
    <>
      <Link to="/cafes" className="m-text">← Daftar kafe</Link>
      <h1 className="m-h1">{cafe.name}</h1>
      <p className="m-lead">{cafeLocation(cafe)}</p>
      {cafe.imageUrl && <img className="m-photo" src={cafe.imageUrl} alt={cafe.name} />}
      <div className="m-coasters">
        <div className="m-coaster"><small>Wi-Fi</small><Wifi speed={cafe.wifi_speed} /></div>
        {prices.map(([l, p]) => <div key={l} className="m-coaster"><small>{l}</small><b>{p}</b></div>)}
      </div>
      <h2 className="m-h2">Fasilitas</h2>
      <ul className="m-checks">
        {amenities(cafe).filter((a) => a.value !== null).map((a) => (
          <li key={a.label} className={a.value ? "" : "m-off"}>{a.value ? "✓" : "✗"} {a.label}{!a.value && <span className="sr-only"> (tidak ada)</span>}</li>
        ))}
      </ul>
      {cafe.notes && <p className="m-hand">“{cafe.notes}”</p>}
      <a className="m-btn" href={cafeMapUrl(cafe)} target="_blank" rel="noopener noreferrer">Buka di Google Maps ↗</a>
    </>
  );
}

export function Chapters() {
  return (
    <>
      <p className="m-kicker">Kartu nama</p>
      <h1 className="m-h1">Grup lokal</h1>
      <p className="m-lead">Tiap kota punya grup WhatsApp sendiri buat janjian. Kalau di kotamu belum ada yang ngajak, ajak duluan saja.</p>
      <div className="m-gallery">
        {groupPhotos.map((p) => (
          <figure key={p.src}><img src={p.src} alt={`Teman-teman VFC ngopi bareng di ${p.label}`} /><figcaption>{p.label}</figcaption></figure>
        ))}
      </div>
      <div className="m-bizcards">
        {groups.map((g, i) => (
          <Link key={g.name} to={g.name === "Jogja" ? "/chapters/jogja" : "/join"} className="m-bizcard" style={{ ["--c" as string]: cardColors[i] }}>
            <b>VFC {g.name}</b>
            <span>
              {g.name === "Jogja"
                ? `Grup pertama VFC. Teman-teman di Jogja sudah mengulas ${cafes.filter((c) => c.chapter === "jogja").length} kafe.`
                : g.description}
            </span>
            <em>{g.name === "Jogja" ? "Jelajahi Jogja" : "Gabung VFC"} →</em>
          </Link>
        ))}
      </div>
      <p className="m-dim">Terakhir kami cek pada 16 Desember 2026.</p>
    </>
  );
}

export function Jogja() {
  return (
    <>
      <Link to="/chapters" className="m-text">← Semua grup</Link>
      <h1 className="m-h1">VFC Jogja</h1>
      <img className="m-photo" src="/bancakan/assets/jogja-meet.jpg" alt="Teman-teman VFC ngopi bareng di Jogja" width={1080} height={608} />
      <p className="m-lead">Di Jogja, kami sering janjian di kafe. Kadang sambil kerja, kadang cuma ngobrol sampai lupa waktu. Punya kafe langganan? Ajak kami ke sana, dong.</p>
      <h2 className="m-h2">Wi-Fi paling kencang di Jogja</h2>
      <CafeList list={fastestCafes(cafes.filter((c) => c.chapter === "jogja"), 6)} />
      <p className="m-hand">Coba tanya di grup: “Ada yang mau ngopi sore ini?”</p>
      <Link to="/join" className="m-btn">Gabung VFC Jogja</Link>
    </>
  );
}

export function Events() {
  const ev = useEvents();
  return (
    <>
      <p className="m-kicker">Agenda</p>
      <h1 className="m-h1">Kapan kita ngopi?</h1>
      <p className="m-lead">Biasanya kami ngobrol bebas. Sesekali ada yang cerita di depan. Datang buat dengar dulu juga boleh.</p>
      {ev.error && <p role="alert" className="m-alert">{ev.error}</p>}
      {ev.loading ? <p className="m-dim">Membuka agenda…</p> : !ev.error && (
        <>
          {ev.upcoming.length === 0 && <p>Belum ada jadwal baru. <Link to="/chapters">Cari grup di kotamu →</Link></p>}
          {ev.upcoming.map((event, i) => {
            const map = resolveEventMapUrl(event);
            const bancakan = event.id === BANCAKAN_ID;
            const cafe = cafeForEvent(event);
            const image = resolveEventImage(event);
            return (
              <article key={event.id} {...eventCardProps(event)} className="m-agenda">
                {image && <img className="m-photo" src={image} alt="" />}
                <p className="m-agenda-day">
                  <span>{event.date === ev.today ? "Hari ini" : i === 0 ? "Acara terdekat" : "Berikutnya"}</span>
                  <time dateTime={event.date}>{eventDate(event.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</time>
                </p>
                <h2 className="m-h2">{event.title}</h2>
                <p className="m-hand">{timeRange(event)} · {cafe ? <Link to={`/cafes/${cafe.slug}`}>{event.location}</Link> : event.location}</p>
                <p>{event.description}</p>
                <div className="m-actions">
                  {event.registrationUrl && isSafeUrl(event.registrationUrl) && <a className="m-btn" href={event.registrationUrl}>{bancakan ? "Daftar gratis" : "Daftar"} ↗</a>}
                  {map && <a className="m-text" href={map}>Buka peta ↗</a>}
                  {bancakan && <a className="m-text" href={DECK_URL}>Materi VFC ↗</a>}
                  <a className="m-text" href={`#${event.id}`} onClick={() => void ev.copyLink(event.id)} aria-live="polite">{ev.copied === event.id ? "Tautan tersalin" : "Salin tautan"}</a>
                </div>
                {bancakan && <p className="m-dim">Tunggu konfirmasi dari panitia setelah mendaftar.</p>}
              </article>
            );
          })}
          {ev.past.length > 0 && <h2 className="m-h2">Halaman sebelumnya</h2>}
          <ul className="m-menu m-past">
            {ev.past.map((event) => (
              <li key={event.id} {...eventCardProps(event)}>
                {resolveEventImage(event) && <img className="m-thumb" src={resolveEventImage(event)} alt="" loading="lazy" />}
                <span><b>{event.title}</b><small>{eventDate(event.date, { day: "numeric", month: "short", year: "numeric" })} · {event.location}</small><small>{event.description}</small></span>
              </li>
            ))}
          </ul>
          <button className="m-text" onClick={() => void ev.reload()}>Muat ulang jadwal</button>
        </>
      )}
    </>
  );
}

export function About() {
  return (
    <>
      <p className="m-kicker">Ditulis di serbet</p>
      <h1 className="m-h1">“Atau ada yang mau sekalian nimbrung juga?”</h1>
      <p><a href={ORIGIN_TWEET}>Zain Fathoni di X, 13 Februari 2025 ↗</a></p>
      <a href={FIRST_MEETUP_TWEET} className="m-polaroid">
        <img src="/ngopi-pertama.webp" width={764} height={428} alt="Empat foto dari pertemuan pertama VFC di Jogja" />
        <span>Ngopi pertama di Jogja ↗</span>
      </a>
      <h2 className="m-h2">Mulanya cuma cari kafe</h2>
      <p>Pagi itu Zain mau kerja dari kafe di Jogja. Dia minta rekomendasi di X, lalu sekalian ngajak orang lain ikut. Hari itu juga kami ketemu di kafe.</p>
      <p>
        Waktu grup WhatsApp Jogja tembus 100 anggota, kami <a href={SITE_THREAD}>bikin situs ini</a> supaya{" "}
        <Link to="/cafes">daftar kafe yang Wi-Fi-nya kencang</Link> nggak tenggelam di riwayat obrolan.
      </p>
      <h2 className="m-h2">Kalau baru pertama datang</h2>
      <p>Kamu nggak perlu jago AI dan nggak perlu siapin materi. Bawa saja pertanyaanmu. Teman semejamu mungkin guru, penjual online, orang pemasaran, atau lagi cari kerja. Mereka juga datang buat tanya.</p>
      <p>Sesekali kami mengundang pembicara, seperti waktu <a href={HARNESS_TWEET}>Harness Battle di Road to Bancakan</a>.</p>
      <h2 className="m-h2">Buat tim dan kantor</h2>
      <p>Kalau timmu butuh pelatihan AI atau ingin menghubungkan AI ke sistem yang sudah dipakai, ceritakan dulu pekerjaan yang ingin kalian permudah.</p>
      <div className="m-actions">
        <Link to="/join" className="m-btn">Gabung VFC →</Link>
        {socials.map((s) => <a key={s.label} className="m-text" href={s.href}>{s.label} ↗</a>)}
      </div>
    </>
  );
}

export function Join() {
  const j = useJoin();
  return (
    <>
      <p className="m-kicker">Ponsel</p>
      <h1 className="m-h1">Minta undangan grup</h1>
      <p className="m-lead">Kami janjian lewat WhatsApp. Isi data singkat ini, lalu kamu dapat tautan grup. Belum pernah pakai AI juga boleh ikut.</p>
      {j.result ? (
        <div role="status" tabIndex={-1} ref={focusResult} className="m-result">
          <h2 className="m-h2">{j.result.inviteUrl ? inviteCopy.invitedTitle : inviteCopy.waitingTitle}</h2>
          <p>{j.result.inviteUrl ? inviteCopy.invitedBody : inviteCopy.waitingBody}</p>
          {j.result.inviteUrl && <a className="m-btn" href={j.result.inviteUrl} target="_blank" rel="noopener noreferrer">{inviteCopy.inviteButton}</a>}
        </div>
      ) : (
        <form onSubmit={j.submit} className="m-form">
          <label>Nama<input type="text" autoComplete="name" required value={j.form.name} onChange={(e) => j.set("name", e.target.value)} placeholder="Nama kamu" /></label>
          <label>Kota<input type="text" autoComplete="address-level2" required value={j.form.city} onChange={(e) => j.set("city", e.target.value)} placeholder="Kamu tinggal di kota mana?" /></label>
          <label>Nomor WhatsApp<input type="tel" autoComplete="tel" required value={j.form.whatsapp} onChange={(e) => j.set("whatsapp", e.target.value)} placeholder="+62 812 3456 7890" /></label>
          <label>Dari mana kamu tahu VFC?
            <select required value={j.form.referralSource} onChange={(e) => j.set("referralSource", e.target.value)}>
              <option value="" disabled>Pilih salah satu…</option>
              {referralSources.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </label>
          {j.needsRole && <label>Apa kegiatanmu sehari-hari?<textarea required rows={2} value={j.form.role} onChange={(e) => j.set("role", e.target.value)} placeholder="Misalnya, saya mengajar matematika di SMP." /></label>}
          {j.referralPrompt && <label>{j.referralPrompt.label}<input type="text" value={j.form.referralName} onChange={(e) => j.set("referralName", e.target.value)} placeholder={j.referralPrompt.placeholder} /></label>}
          {j.error && <p role="alert" className="m-alert">{j.error}</p>}
          <button type="submit" className="m-btn" disabled={j.loading}>{j.loading ? "Mengirim…" : "Kirim pendaftaran"}</button>
        </form>
      )}
    </>
  );
}
