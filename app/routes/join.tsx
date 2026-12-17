import { useState, type FormEvent } from "react";
import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [
  { title: "Gabung — Vibe From Cafe" },
  {
    name: "description",
    content:
      "Baru mau coba AI? Minta undangan grup WhatsApp Vibe From Cafe buat janjian ngopi di kotamu.",
  },
];

type InterestForm = {
  name: string;
  city: string;
  role: string;
  whatsapp: string;
  referralSource: string;
  referralName: string;
};

type WhatsappInviteConfig = {
  groupInviteUrl: string;
  messageTemplate: string;
};

type JoinResponse = {
  whatsappInvite?: Partial<WhatsappInviteConfig>;
};

const initialForm: InterestForm = {
  name: "",
  city: "",
  role: "",
  whatsapp: "",
  referralSource: "",
  referralName: "",
};

const REFERRAL_SOURCES = [
  { value: "bancakan", label: "Stan Bancakan" },
  { value: "friend", label: "Teman" },
  { value: "instagram", label: "Instagram" },
  { value: "threads", label: "Threads" },
  { value: "twitter", label: "X (Twitter)" },
  { value: "github", label: "GitHub" },
  { value: "other", label: "Lainnya" },
];

export default function Join() {
  const [form, setForm] = useState<InterestForm>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappInvite, setWhatsappInvite] =
    useState<WhatsappInviteConfig | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField<K extends keyof InterestForm>(
    key: K,
    value: InterestForm[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        setError(
          response.status === 400
            ? "Lengkapi semua kolom wajib."
            : "Pendaftaran gagal. Coba lagi nanti.",
        );
        return;
      }

      const data = (await response.json()) as JoinResponse;
      setWhatsappInvite({
        groupInviteUrl: data.whatsappInvite?.groupInviteUrl?.trim() ?? "",
        messageTemplate: data.whatsappInvite?.messageTemplate?.trim() ?? "",
      });
      setSubmitted(true);
    } catch {
      setError(
        "Formulir belum terkirim. Periksa koneksi internetmu dan coba lagi.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 py-6 lg:grid-cols-2 lg:gap-16 lg:py-14">
      <div>
        <h1 className="page-title mb-4 text-balance lg:text-8xl">
          Gabung Vibe From Cafe
        </h1>
        <p className="max-w-md text-pretty text-vfc-muted lg:text-lg">
          Penasaran sama AI? Kamu boleh ikut meski belum pernah pakai. Kami
          biasanya janjian lewat WhatsApp. Isi formulir ini buat minta undangan grup.
        </p>
        <img
          src="/ngopi-bareng.webp"
          alt="Teman-teman VFC di kafe"
          width={1110}
          height={600}
          className="mt-8 hidden w-full lg:block"
        />
      </div>

      <div className="border-t-4 border-vfc-yellow pt-5">
        {submitted ? (
          <div
            role="status"
            tabIndex={-1}
            ref={(panel) => {
              panel?.focus({ preventScroll: true });
              panel?.scrollIntoView?.({ block: "nearest" });
            }}
            className="scroll-mt-24 bg-vfc-surface p-6 focus-visible:outline-vfc-yellow"
          >
            {whatsappInvite?.groupInviteUrl ? (
              <>
                <h2 className="mb-3 text-2xl font-semibold text-vfc-yellow">
                  Ini undanganmu!
                </h2>
                <p className="mx-auto mb-6 max-w-xl text-vfc-muted">
                  Setelah masuk grup, kenalkan diri dan sebutkan kotamu supaya
                  teman-teman yang tinggal di dekatmu bisa menyapa.
                </p>
                <a
                  href={whatsappInvite.groupInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-lg bg-vfc-yellow px-6 py-2.5 font-semibold text-vfc-black transition-colors hover:bg-yellow-300"
                >
                  Gabung grup WhatsApp
                </a>
              </>
            ) : (
              <>
                <h2 className="mb-3 text-2xl font-semibold text-vfc-yellow">
                  Terima kasih sudah mendaftar!
                </h2>
                <p className="text-vfc-muted">
                  Kami sudah menerima datamu. Tim VFC akan segera mengirimkan
                  undangan grup WhatsApp.
                </p>
              </>
            )}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid gap-3 sm:grid-cols-2 sm:gap-4 [&>label:nth-child(n+3)]:col-span-full [&_input]:rounded-none [&_textarea]:rounded-none [&_select]:rounded-none"
          >
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-vfc-white">
                Nama
              </span>
              <input
                type="text"
                autoComplete="name"
                required
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                className="w-full rounded-lg border border-vfc-border bg-vfc-black px-4 py-2.5 text-vfc-white outline-none transition-colors focus:border-vfc-yellow"
                placeholder="Nama kamu"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-vfc-white">
                Kota
              </span>
              <input
                type="text"
                autoComplete="address-level2"
                required
                value={form.city}
                onChange={(event) => updateField("city", event.target.value)}
                className="w-full rounded-lg border border-vfc-border bg-vfc-black px-4 py-2.5 text-vfc-white outline-none transition-colors focus:border-vfc-yellow"
                placeholder="Kamu tinggal di kota mana?"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-vfc-white">
                Nomor WhatsApp
              </span>
              <input
                type="tel"
                autoComplete="tel"
                required
                value={form.whatsapp}
                onChange={(event) =>
                  updateField("whatsapp", event.target.value)
                }
                className="w-full rounded-lg border border-vfc-border bg-vfc-black px-4 py-2.5 text-vfc-white outline-none transition-colors focus:border-vfc-yellow"
                placeholder="+62 812 3456 7890"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-vfc-white">
                Dari mana kamu tahu VFC?
              </span>
              <select
                required
                value={form.referralSource}
                onChange={(event) => {
                  updateField("referralSource", event.target.value);
                  updateField("referralName", "");
                  if (event.target.value === "bancakan") updateField("role", "");
                }}
                className="w-full rounded-lg border border-vfc-border bg-vfc-black px-4 py-2.5 text-vfc-white outline-none transition-colors focus:border-vfc-yellow"
              >
                <option value="" disabled>
                  Pilih salah satu…
                </option>
                {REFERRAL_SOURCES.map((source) => (
                  <option key={source.value} value={source.value}>
                    {source.label}
                  </option>
                ))}
              </select>
            </label>

            {form.referralSource !== "bancakan" && (
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-vfc-white">
                  Apa kegiatanmu sehari-hari?
                </span>
                <textarea
                  required
                  value={form.role}
                  onChange={(event) => updateField("role", event.target.value)}
                  rows={2}
                  className="w-full rounded-lg border border-vfc-border bg-vfc-black px-4 py-2.5 text-vfc-white outline-none transition-colors focus:border-vfc-yellow"
                  placeholder="Misalnya, saya mengajar matematika di SMP."
                />
              </label>
            )}

            {form.referralSource === "friend" && (
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-vfc-white">
                  Siapa yang mengajakmu?
                </span>
                <input
                  type="text"
                  value={form.referralName}
                  onChange={(event) =>
                    updateField("referralName", event.target.value)
                  }
                  className="w-full rounded-lg border border-vfc-border bg-vfc-black px-4 py-2.5 text-vfc-white outline-none transition-colors focus:border-vfc-yellow"
                  placeholder="Nama atau nomor WhatsApp temanmu"
                />
              </label>
            )}

            {form.referralSource === "other" && (
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-vfc-white">
                  Ceritakan bagaimana kamu menemukan VFC
                </span>
                <input
                  type="text"
                  value={form.referralName}
                  onChange={(event) =>
                    updateField("referralName", event.target.value)
                  }
                  className="w-full rounded-lg border border-vfc-border bg-vfc-black px-4 py-2.5 text-vfc-white outline-none transition-colors focus:border-vfc-yellow"
                  placeholder="Misalnya, lewat Google, artikel, atau acara"
                />
              </label>
            )}

            {error && (
              <p role="alert" className="col-span-full text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="col-span-full cursor-pointer bg-vfc-yellow px-6 py-3 font-semibold text-vfc-black hover:bg-yellow-300 disabled:cursor-not-allowed disabled:bg-vfc-border disabled:text-vfc-muted"
            >
              {loading ? "Mengirim…" : "Kirim pendaftaran"}
            </button>
          </form>
        )}
      </div>

      <div className="col-span-full grid gap-6 border-t border-vfc-border pt-6 md:grid-cols-3">
        <a
          href="https://x.com/vibefromcafe"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-vfc-border bg-vfc-surface p-5 transition-colors hover:border-vfc-yellow"
        >
          <div>
            <h2 className="text-lg font-semibold text-vfc-white group-hover:text-vfc-yellow">
              X (Twitter)
            </h2>
            <p className="text-sm text-vfc-muted">
              Ikuti @vibefromcafe untuk kabar komunitas dan jadwal ngopi bareng.
            </p>
          </div>
          <span className="text-vfc-muted group-hover:text-vfc-yellow">
            &rarr;
          </span>
        </a>

        <a
          href="https://instagram.com/vibefromcafe"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-vfc-border bg-vfc-surface p-5 transition-colors hover:border-vfc-yellow"
        >
          <div>
            <h2 className="text-lg font-semibold text-vfc-white group-hover:text-vfc-yellow">
              Instagram
            </h2>
            <p className="text-sm text-vfc-muted">
              Lihat foto acara dan cerita dari kafe di @vibefromcafe.
            </p>
          </div>
          <span className="text-vfc-muted group-hover:text-vfc-yellow">
            &rarr;
          </span>
        </a>

        <a
          href="https://github.com/zainfathoni/vibefromcafe"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-vfc-border bg-vfc-surface p-5 transition-colors hover:border-vfc-yellow"
        >
          <div>
            <h2 className="text-lg font-semibold text-vfc-white group-hover:text-vfc-yellow">
              GitHub
            </h2>
            <p className="text-sm text-vfc-muted">
              Bantu kami mengembangkan situs ini.
            </p>
          </div>
          <span className="text-vfc-muted group-hover:text-vfc-yellow">
            &rarr;
          </span>
        </a>
      </div>
    </div>
  );
}
