import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import type { MetaFunction } from "react-router";
import cafes from "../data/cafes.json";
import type { Cafe, Event } from "../data/types";

const cafesById = new Map((cafes as Cafe[]).map((c) => [c.slug, c]));

export const meta: MetaFunction = () => [
  { title: "Acara — Vibe From Cafe" },
  {
    name: "description",
    content: "Cari jadwal ngopi bareng VFC untuk kenalan dan saling cerita.",
  },
];

interface EventsResponse {
  events?: Event[];
}

const tagLabels: Record<string, string> = {
  coworking: "kerja bareng",
  meetup: "pertemuan",
  networking: "kenalan",
  sharing: "berbagi cerita",
};

export function groupEvents(events: Event[], now: Date) {
  const timeZone = "Asia/Jakarta";
  const today = now.toLocaleDateString("sv-SE", { timeZone });
  const time = now.toLocaleTimeString("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
  });
  const upcoming: Event[] = [];
  const past: Event[] = [];
  // The API returns events in start order. Keep events without an end time visible all day.
  for (const event of events) {
    if (
      event.date < today ||
      (event.date === today && event.endTime && event.endTime <= time)
    ) {
      past.push(event);
    } else {
      upcoming.push(event);
    }
  }
  return { today, upcoming, past: past.reverse() };
}

function formatEventDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return parsed.toLocaleDateString("id-ID", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatEventTime(time: string) {
  const [hours, minutes] = time.split(":");
  if (!hours || !minutes) {
    return time;
  }

  return `${hours}:${minutes} WIB`;
}

function isSafeUrl(url: string): boolean {
  try {
    const parsed = new URL(url, "https://placeholder.invalid");
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getEventIdFromHash(hash: string): string | null {
  if (!hash.startsWith("#") || hash.length < 2) {
    return null;
  }

  const decodedHash = decodeURIComponent(hash.slice(1)).trim();
  if (!decodedHash) {
    return null;
  }

  return decodedHash;
}

export function focusEventFromHash(hash: string) {
  if (typeof document === "undefined") {
    return false;
  }

  const eventId = getEventIdFromHash(hash);
  if (!eventId) {
    return false;
  }

  const target = document.getElementById(eventId);
  if (!(target instanceof HTMLElement) || !target.dataset.eventCard) {
    return false;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });
  target.focus({ preventScroll: true });
  return true;
}

export function resolveEventImage(event: Event): string | undefined {
  const url =
    event.imageUrl ||
    (event.cafeId ? cafesById.get(event.cafeId)?.imageUrl : undefined);
  if (!url) return undefined;
  if (url.startsWith("/")) return url;
  return isSafeUrl(url) ? url : undefined;
}

export function resolveEventMapUrl(event: Event): string | undefined {
  const url =
    event.mapUrl ||
    (event.cafeId ? cafesById.get(event.cafeId)?.mapUrl : undefined);
  if (!url) return undefined;
  return isSafeUrl(url) ? url : undefined;
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [now, setNow] = useState(() => new Date());
  const [copied, setCopied] = useState<string>();
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/events");
      if (!response.ok) throw new Error(response.statusText);
      const data = (await response.json()) as EventsResponse;
      setEvents(data.events ?? []);
    } catch {
      setError("Daftar acara gagal dimuat. Coba muat ulang.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  useEffect(() => {
    if (loading) {
      return;
    }

    const focusCurrentHash = () => {
      focusEventFromHash(window.location.hash);
    };

    focusCurrentHash();
    window.addEventListener("hashchange", focusCurrentHash);
    return () => window.removeEventListener("hashchange", focusCurrentHash);
  }, [loading, events]);

  const copyEventLink = async (eventId: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${eventId}`;

    if (window.navigator.clipboard && window.isSecureContext) {
      try {
        await window.navigator.clipboard.writeText(url);
        setCopied(eventId);
      } catch {
        // Ignore clipboard failures, the hash navigation still works.
      }
    }
  };

  const { today, upcoming, past } = groupEvents(events, now);
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="page-title">Ketemu di mana?</h1>
          <p className="mt-2 max-w-2xl text-vfc-muted">
            Biasanya kami ngopi sambil tukar cerita soal AI. Mau ikut dengar
            dulu juga boleh.
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-lg border border-red-400/40 bg-red-950/40 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-vfc-border bg-vfc-surface px-5 py-10 text-center text-vfc-muted">
          Memuat acara…
        </div>
      ) : (
        !error && (
          <>
            {upcoming.length === 0 && (
              <div className="bg-vfc-yellow p-6 text-vfc-black">
                <h2 className="section-title">Belum ada jadwal baru</h2>
                <p className="mt-2">
                  Mau ajak teman ngopi?{" "}
                  <Link className="font-semibold underline" to="/chapters">
                    Cari grup di kotamu →
                  </Link>
                </p>
              </div>
            )}
            <div className="space-y-5">
              {upcoming.map((event, index) => {
                const map = resolveEventMapUrl(event);
                const image = resolveEventImage(event);
                const bancakan = event.id === "bancakan-jogjadevs-2026";
                const date = new Date(event.date);
                return (
                  <article
                    key={event.id}
                    id={event.id}
                    data-event-card="true"
                    tabIndex={-1}
                    className="grid scroll-mt-24 bg-vfc-yellow text-vfc-black focus:outline-offset-4 focus:outline-vfc-yellow md:grid-cols-[26%_1fr]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-black/40 p-5 md:flex-col md:justify-center md:border-r-2 md:border-b-0 md:p-8">
                      <p className="bg-vfc-black px-3 py-1 font-mono text-sm uppercase text-vfc-yellow">
                        {event.date === today
                          ? "Hari ini"
                          : index === 0
                            ? "Acara terdekat"
                            : "Berikutnya"}
                      </p>
                      <time
                        dateTime={event.date}
                        className="font-display text-xl font-black uppercase md:text-center md:text-3xl"
                      >
                        {date.toLocaleDateString("id-ID", {
                          weekday: "long",
                          timeZone: "UTC",
                        })}{" "}
                        <span className="md:block md:text-[8rem] md:leading-none lg:text-[10rem]">
                          {date.getUTCDate()}
                        </span>{" "}
                        {date.toLocaleDateString("id-ID", {
                          month: "long",
                          year: "numeric",
                          timeZone: "UTC",
                        })}
                      </time>
                    </div>
                    <div className="min-w-0 p-5 sm:p-8 lg:p-10">
                      {image && (
                        <img
                          src={image}
                          alt=""
                          className="mb-5 aspect-video w-full object-cover grayscale lg:float-right lg:ml-5 lg:w-1/3"
                        />
                      )}
                      <h2 className="section-title text-4xl lg:text-6xl">
                        {event.title}
                      </h2>
                      <p className="mt-4 font-semibold">
                        {event.time
                          ? `${event.time.replace(":", ".")}${event.endTime ? `–${event.endTime.replace(":", ".")}` : ""} WIB`
                          : "Jam menyusul"}
                      </p>
                      <p>
                        {event.cafeId ? (
                          <Link
                            className="underline"
                            to={`/cafes/${event.cafeId}`}
                          >
                            {event.location}
                          </Link>
                        ) : (
                          event.location
                        )}
                      </p>
                      <p className="my-5 max-w-[56ch] text-pretty">
                        {event.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-semibold">
                        {event.registrationUrl &&
                          isSafeUrl(event.registrationUrl) && (
                            <a
                              className="bg-vfc-black px-4 py-3 text-white hover:underline"
                              href={event.registrationUrl}
                            >
                              {bancakan ? "Daftar gratis" : "Daftar"} ↗
                            </a>
                          )}
                        {map && (
                          <a className="py-3 hover:underline" href={map}>
                            Buka peta ↗
                          </a>
                        )}
                        {bancakan && (
                          <a href="/bancakan/" className="py-3 hover:underline">
                            Materi VFC ↗
                          </a>
                        )}
                        <a
                          href={`#${event.id}`}
                          onClick={() => void copyEventLink(event.id)}
                          className="py-3 hover:underline"
                          aria-live="polite"
                        >
                          {copied === event.id
                            ? "Tautan tersalin"
                            : "Salin tautan"}
                        </a>
                      </div>
                      {bancakan && (
                        <p className="mt-3 text-sm">
                          Tunggu konfirmasi dari panitia setelah mendaftar.
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            {past.length > 0 && (
              <section className="mt-12">
                <h2 className="section-title mb-5 text-vfc-yellow">
                  Acara sebelumnya
                </h2>
                <div className="divide-y divide-vfc-border border-y border-vfc-border">
                  {past.map((event) => {
                    const imageUrl = resolveEventImage(event);
                    const mapUrl = resolveEventMapUrl(event);
                    return (
                      <article
                        key={event.id}
                        id={event.id}
                        data-event-card="true"
                        tabIndex={-1}
                        className="grid scroll-mt-24 items-start gap-5 py-8 focus:outline-vfc-yellow md:grid-cols-[10rem_1fr] lg:grid-cols-[12rem_1fr_15rem]"
                      >
                        <div className="flex flex-wrap items-center gap-3 md:block">
                          <time
                            dateTime={event.date}
                            className="font-display text-xl font-black uppercase lg:text-2xl"
                          >
                            {formatEventDate(event.date)}
                          </time>
                          {event.time && (
                            <p className="font-mono text-sm md:mt-3">
                              {formatEventTime(event.time)}
                            </p>
                          )}
                        </div>
                        <div className="space-y-4">
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <h3 className="section-title">{event.title}</h3>
                              <a
                                href={`#${event.id}`}
                                aria-label={`Salin tautan acara ${event.title}`}
                                onClick={() => {
                                  void copyEventLink(event.id);
                                }}
                                className="shrink-0 text-vfc-muted transition-colors hover:text-vfc-yellow focus:text-vfc-yellow focus:outline-none"
                              >
                                #
                              </a>
                            </div>
                          </div>

                          <p className="max-w-prose leading-relaxed text-vfc-muted">
                            {event.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-vfc-white/90">
                            {event.id === "bancakan-jogjadevs-2026" && (
                              <a
                                href="/bancakan/"
                                className="text-vfc-yellow hover:underline"
                              >
                                Materi VFC ↗
                              </a>
                            )}
                            {event.cafeId ? (
                              <Link
                                to={`/cafes/${event.cafeId}`}
                                className="underline decoration-vfc-yellow/40 underline-offset-2 transition-colors hover:text-vfc-yellow"
                              >
                                {event.location}
                              </Link>
                            ) : (
                              <span>{event.location}</span>
                            )}
                            {mapUrl && (
                              <a
                                href={mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-vfc-muted transition-colors hover:text-vfc-yellow"
                              >
                                <svg
                                  className="h-3.5 w-3.5"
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
                                Peta
                              </a>
                            )}
                          </div>

                          {event.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {event.tags.map((tag) => (
                                <span
                                  key={`${event.id}-${tag}`}
                                  className="rounded-full border border-vfc-border bg-vfc-black px-2.5 py-1 text-xs text-vfc-muted"
                                >
                                  {tagLabels[tag] ?? tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        {imageUrl && (
                          <img
                            src={imageUrl}
                            alt={event.title}
                            loading="lazy"
                            className="aspect-video w-full object-cover grayscale md:col-start-2 lg:col-start-3"
                          />
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        )
      )}
      <button type="button" disabled={loading} onClick={() => void loadEvents()}
        className="mt-5 cursor-pointer py-3 text-vfc-muted underline underline-offset-4 hover:text-vfc-yellow disabled:hidden">
        Muat ulang jadwal
      </button>
    </div>
  );
}
