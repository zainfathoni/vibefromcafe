import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from "react-router";
import type { LinksFunction, MetaFunction } from "react-router";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import "./app.css";

const SITE_URL = "https://vibefromcafe.id/";
const SITE_TITLE = "Vibe From Cafe | Ngopi bareng?";
const SITE_DESCRIPTION =
  "Vibe From Cafe adalah komunitas buat siapa saja yang penasaran sama AI. Kami ketemu di kafe, kenalan, dan saling cerita soal pengalaman pakai AI sehari-hari.";
const OG_IMAGE_URL = `${SITE_URL}og-image.png`;

export const meta: MetaFunction = () => [
  { title: SITE_TITLE },
  { name: "description", content: SITE_DESCRIPTION },
  { property: "og:title", content: SITE_TITLE },
  { property: "og:description", content: SITE_DESCRIPTION },
  { property: "og:image", content: OG_IMAGE_URL },
  { property: "og:url", content: SITE_URL },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: SITE_TITLE },
  { name: "twitter:description", content: SITE_DESCRIPTION },
  { name: "twitter:image", content: OG_IMAGE_URL },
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

function GoogleFonts() {
  return (
    <>
      {/* Load Google Fonts asynchronously to avoid render-blocking */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        media="print"
        onLoad={(e) => {
          (e.currentTarget as HTMLLinkElement).media = "all";
        }}
      />
      <noscript>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        />
      </noscript>
    </>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/logos/vfc/cup.png" />
        <link rel="apple-touch-icon" href="/logos/vfc/cup.png" />
        <link rel="preload" href="/fonts/barlow-condensed-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <Meta />
        <Links />
        <GoogleFonts />
      </head>
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  const error = useRouteError();
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="mb-6 text-3xl font-semibold">
        {missing ? "Halaman tidak ditemukan" : "Halaman gagal dimuat"}
      </h1>
      <Link to="/" className="text-vfc-yellow hover:underline">Kembali ke beranda</Link>
    </div>
  );
}
