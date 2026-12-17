import { Link, NavLink } from "react-router";
import { useState } from "react";

const navLinks = [
  { to: "/cafes", label: "Kafe" },
  { to: "/chapters", label: "Komunitas" },
  { to: "/events", label: "Acara" },
  { to: "/about", label: "Tentang" },
  { to: "/join", label: "Gabung" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-vfc-black text-vfc-white">
      <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
        <Link to="/" aria-label="Beranda Vibe From Cafe" onClick={() => setOpen(false)} className="flex items-center gap-2 font-display text-2xl font-black uppercase">
          <img src="/logos/vfc/cup.png" alt="" width={44} height={44} />
          Vibe From Cafe
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-sm font-medium last:outline last:px-5 ${
                  isActive
                    ? "bg-vfc-yellow text-vfc-black"
                    : "text-vfc-white/80 hover:bg-vfc-surface hover:text-vfc-yellow"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-vfc-white hover:text-vfc-yellow p-1"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Buka atau tutup menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-vfc-border px-4 pb-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-vfc-yellow text-vfc-black"
                    : "text-vfc-white/80 hover:bg-vfc-surface hover:text-vfc-yellow"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
