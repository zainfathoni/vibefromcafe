import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteError,
} from "react-router";
import type { LinksFunction, MetaFunction } from "react-router";
import { Shell } from "./meja/Meja";
import "./meja/meja.css";
import "./app.css";

const SITE_URL = "https://vibefromcafe.id/";
const SITE_TITLE = "Vibe From Cafe | Ngopi bareng?";
const SITE_DESCRIPTION =
  "Vibe From Cafe adalah komunitas buat siapa saja yang penasaran sama AI. Kami ketemu di kafe, kenalan, dan saling cerita soal pengalaman pakai AI sehari-hari.";
// Bump ?v= when the image changes; WhatsApp and X cache previews by URL.
const OG_IMAGE_URL = `${SITE_URL}og-image.png?v=meja`;
const OG_IMAGE_ALT = "Meja kafe dilihat dari atas: kartu bertuliskan Ngopi bareng? dikelilingi secangkir kopi, agenda, ponsel dengan grup WhatsApp VFC, kartu nama grup lokal, dan laptop";

export const meta: MetaFunction = () => [
  { title: SITE_TITLE },
  { name: "description", content: SITE_DESCRIPTION },
  { property: "og:title", content: SITE_TITLE },
  { property: "og:description", content: SITE_DESCRIPTION },
  { property: "og:image", content: OG_IMAGE_URL },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: OG_IMAGE_ALT },
  { property: "og:url", content: SITE_URL },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: SITE_TITLE },
  { name: "twitter:description", content: SITE_DESCRIPTION },
  { name: "twitter:image", content: OG_IMAGE_URL },
  { name: "twitter:image:alt", content: OG_IMAGE_ALT },
];

export const links: LinksFunction = () => [
  {
    rel: "preconnect",
    href: "https://fonts.googleapis.com",
  },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
];

// A plain stylesheet: the prerendered shell loads it before React hydrates,
// so an onLoad media swap would never fire. display=swap keeps text visible.
function GoogleFonts() {
  return <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Fraunces:opsz,wght@9..144,500;9..144,800&family=Instrument+Sans:wght@400;600&display=swap" />;
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Bump ?v= when the icons change; Safari caches favicons by URL, even in private tabs. */}
        <link rel="icon" href="/favicon.ico?v=meja" sizes="any" />
        <link rel="icon" type="image/png" sizes="180x180" href="/logos/vfc/cup.png?v=meja" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png?v=meja" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=meja" />
        <meta name="theme-color" content="#7b4a2c" />
        <Meta />
        <Links />
        <GoogleFonts />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

// The SPA shell is rendered once for "/", so path-dependent chrome lives here,
// not in Layout. Admin keeps its plain dark dashboard.
function Chrome({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  if (pathname.startsWith("/admin")) return <main className="flex-1">{children}</main>;
  return <Shell home={pathname === "/"}>{children}</Shell>;
}

export default function App() {
  return (
    <Chrome>
      <Outlet />
    </Chrome>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <Chrome>
    <div>
      <h1 className="m-h1">
        {missing ? "Halaman tidak ditemukan" : "Halaman gagal dimuat"}
      </h1>
      <Link to="/" className="m-text">Kembali ke meja</Link>
    </div>
    </Chrome>
  );
}
