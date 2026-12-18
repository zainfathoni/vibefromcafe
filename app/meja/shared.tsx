// Content, data helpers, and form/event behavior behind the Meja pages.
import { useCallback, useEffect, useState, type FormEvent } from "react";
import cafesData from "../data/cafes.json";
import seedEvents from "../data/events.json";
import { communities } from "../data/chapters";
import type { Cafe, Event } from "../data/types";
export const cafes = cafesData as Cafe[];
const cafesById = new Map(cafes.map((c) => [c.slug, c]));
export const BANCAKAN_ID = "bancakan-jogjadevs-2026";
export const DECK_URL = "/bancakan/";

export const groups = [
  { name: "Jogja", description: "VFC berawal di Jogja pada Februari 2025." },
  ...communities,
];

export const socials = [
  { label: "X", handle: "@vibefromcafe", href: "https://x.com/vibefromcafe" },
  { label: "Instagram", handle: "@vibefromcafe", href: "https://instagram.com/vibefromcafe" },
  { label: "GitHub", handle: "@vibefromcafe", href: "https://github.com/vibefromcafe" },
];
export const SOURCE_URL = "https://github.com/zainfathoni/vibefromcafe";
export const ORIGIN_TWEET = "https://x.com/zainfathoni/status/1889837588250579013";
export const FIRST_MEETUP_TWEET = "https://x.com/zainfathoni/status/1890002062207009101";
export const HARNESS_TWEET = "https://x.com/zainfathoni/status/2130198465187872875";
export const SITE_THREAD = "https://www.threads.com/@zain.fathoni/post/DVu5uUWEcJP";

export const groupPhotos = [
  { src: "/bancakan/assets/jogja-meet.jpg", label: "Jogja" },
  { src: "/bancakan/assets/surabaya-malang.jpg", label: "Surabaya–Malang" },
  { src: "/bancakan/assets/jabodetabek.jpg", label: "Jakarta" },
];

/** Upcoming seed event (Bancakan) for home pages, which don't fetch /api/events. */
export function nextSeedEvent(now = new Date()) {
  const sorted = [...(seedEvents as Event[])].filter((e) => e.status === "published").sort((a, b) => a.date.localeCompare(b.date));
  return groupEvents(sorted, now).upcoming[0];
}

export function wifiDown(cafe: Cafe) {
  return parseFloat((cafe.wifi_speed ?? "0").split(":")[0]) || 0;
}

export function wifiParts(speed: string) {
  const [down, up] = speed.split(":").map((s) => s.trim());
  return { down, up };
}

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

export const fastestCafes = (list: Cafe[], n: number) =>
  list.filter((c) => c.wifi_speed).sort((a, b) => wifiDown(b) - wifiDown(a)).slice(0, n);

export const amenityFilters = [
  { key: "has_ac", label: "AC" },
  { key: "has_prayer_room", label: "Musala" },
  { key: "has_power_outlets", label: "Colokan" },
  { key: "quiet_vibes", label: "Suasana tenang" },
  { key: "has_private_room", label: "Ruang pribadi" },
  { key: "has_kids_area", label: "Area bermain anak" },
] as const;
type FilterKey = (typeof amenityFilters)[number]["key"];

export const cafeCities = [...new Set(cafes.map((c) => c.chapter))].sort();

export function useCafeFilters() {
  const [active, setActive] = useState<Set<FilterKey>>(new Set());
  const [city, setCity] = useState("all");
  const toggle = (key: FilterKey) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  const reset = () => {
    setActive(new Set());
    setCity("all");
  };
  const results = cafes.filter(
    (c) => (city === "all" || c.chapter === city) && [...active].every((k) => c[k]),
  );
  return { active, toggle, city, setCity, reset, results, dirty: active.size > 0 || city !== "all" };
}

export function amenities(cafe: Cafe) {
  return [
    { label: "Musala", value: cafe.has_prayer_room },
    { label: "AC", value: cafe.has_ac },
    { label: "Colokan", value: cafe.has_power_outlets },
    { label: "Ruang pribadi", value: cafe.has_private_room },
    { label: "Musik latar", value: cafe.background_music },
    { label: "Suasana tenang", value: cafe.quiet_vibes },
    { label: "Area bermain anak", value: cafe.has_kids_area },
  ];
}

export function isSafeUrl(url: string) {
  try {
    const parsed = new URL(url, "https://placeholder.invalid");
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function cafeMapUrl(cafe: Cafe) {
  if (cafe.mapUrl && isSafeUrl(cafe.mapUrl)) return cafe.mapUrl;
  if (cafe.map_location?.startsWith("http") && isSafeUrl(cafe.map_location)) return cafe.map_location;
  const where = cafe.chapter === "unknown" ? cafe.map_location : cafeLocation(cafe);
  return `https://www.google.com/maps/search/${encodeURIComponent(`${cafe.name} ${where ?? ""}`)}`;
}

export function findCafe(slug: string | undefined) {
  return cafes.find((c) => c.slug === slug);
}

export function cafeForEvent(event: Event) {
  return event.cafeId ? findCafe(event.cafeId) : undefined;
}

export function timeRange(event: Event) {
  if (!event.time) return "Jam menyusul";
  const dot = (t: string) => t.replace(":", ".");
  return `${dot(event.time)}${event.endTime ? `–${dot(event.endTime)}` : ""} WIB`;
}

export function eventDate(date: string, options: Intl.DateTimeFormatOptions) {
  return new Date(date).toLocaleDateString("id-ID", { timeZone: "UTC", ...options });
}

/** Loads /api/events, splits by Asia/Jakarta time, and handles #event links. */
export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());
  const [copied, setCopied] = useState<string>();

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/events");
      if (!response.ok) throw new Error(response.statusText);
      const data = (await response.json()) as { events?: Event[] };
      setEvents(data.events ?? []);
    } catch {
      setError("Daftar acara gagal dimuat. Coba muat ulang.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
    const timer = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(timer);
  }, [load]);

  useEffect(() => {
    if (loading) return;
    const focus = () => focusEventFromHash(window.location.hash);
    focus();
    window.addEventListener("hashchange", focus);
    return () => window.removeEventListener("hashchange", focus);
  }, [loading, events]);

  const copyLink = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    if (window.navigator.clipboard && window.isSecureContext) {
      try {
        await window.navigator.clipboard.writeText(url);
        setCopied(id);
      } catch {
        // The hash link still works without the clipboard.
      }
    }
  };

  return { ...groupEvents(events, now), loading, error, reload: load, copyLink, copied };
}

/** Props every event card needs so links and focus behave the same everywhere. */
export function eventCardProps(event: Event) {
  return { id: event.id, "data-event-card": "true", tabIndex: -1 } as const;
}

export const referralSources = [
  { value: "bancakan", label: "Stan Bancakan" },
  { value: "friend", label: "Teman" },
  { value: "instagram", label: "Instagram" },
  { value: "threads", label: "Threads" },
  { value: "twitter", label: "X (Twitter)" },
  { value: "github", label: "GitHub" },
  { value: "other", label: "Lainnya" },
];

const emptyForm = { name: "", city: "", role: "", whatsapp: "", referralSource: "", referralName: "" };
export type JoinFields = typeof emptyForm;

/** Same contract as /join: Bancakan visitors skip the daily-activity question. */
export function useJoin() {
  const [form, setForm] = useState(emptyForm);
  const [result, setResult] = useState<{ inviteUrl: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = <K extends keyof JoinFields>(key: K, value: string) =>
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "referralSource") {
        next.referralName = "";
        if (value === "bancakan") next.role = "";
      }
      return next;
    });

  const submit = async (event?: FormEvent) => {
    event?.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        setError(response.status === 400 ? "Lengkapi semua kolom wajib." : "Pendaftaran gagal. Coba lagi nanti.");
        return;
      }
      const data = (await response.json()) as { whatsappInvite?: { groupInviteUrl?: string } };
      setResult({ inviteUrl: data.whatsappInvite?.groupInviteUrl?.trim() ?? "" });
    } catch {
      setError("Formulir belum terkirim. Periksa koneksi internetmu dan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    set,
    submit,
    loading,
    error,
    result,
    needsRole: form.referralSource !== "bancakan",
    referralPrompt:
      form.referralSource === "friend"
        ? { label: "Siapa yang mengajakmu?", placeholder: "Nama atau nomor WhatsApp temanmu" }
        : form.referralSource === "other"
          ? { label: "Ceritakan bagaimana kamu menemukan VFC", placeholder: "Misalnya, lewat Google, artikel, atau acara" }
          : null,
  };
}

/** Focus and reveal the result panel, matching the 360×640 phone fix on /join. */
export const focusResult = (panel: HTMLElement | null) => {
  panel?.focus({ preventScroll: true });
  panel?.scrollIntoView?.({ block: "nearest" });
};

export const inviteCopy = {
  invitedTitle: "Ini undanganmu!",
  invitedBody:
    "Setelah masuk grup, kenalkan diri dan sebutkan kotamu supaya teman-teman yang tinggal di dekatmu bisa menyapa.",
  inviteButton: "Gabung grup WhatsApp",
  waitingTitle: "Terima kasih sudah mendaftar!",
  waitingBody: "Kami sudah menerima datamu. Tim VFC akan segera mengirimkan undangan grup WhatsApp.",
};

/** The VFC cup mark drawn as SVG so each direction can recolor it. */
export function CupMark({ bg = "#ffcf0d", fg = "#111110", ring, className }: { bg?: string; fg?: string; ring?: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r={ring ? 47 : 50} fill={bg} stroke={ring} strokeWidth={ring ? 5 : 0} />
      <path d="M26 44h40v20a12 12 0 0 1-12 12H38a12 12 0 0 1-12-12z" fill={fg} />
      <path d="M66 49h4a8 8 0 0 1 0 16h-4" fill="none" stroke={fg} strokeWidth="6" />
      <path d="M38 22c-4 4 4 7 0 12M47 22c-4 4 4 7 0 12M56 22c-4 4 4 7 0 12" fill="none" stroke={fg} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
