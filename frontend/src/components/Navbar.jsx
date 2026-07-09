import { Link, NavLink } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_59822a32-15c9-4c0f-ab9f-cf5961e49efd/artifacts/htl2ghme_PROBITES%20SIGNATURE_STICKER.png";

export default function Navbar() {
  const { count, setOpen } = useCart();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-bg-site/80 border-b border-border">
      <div className="flex items-center justify-between h-20 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        {/* BRAND */}
        <Link to="/" className="flex items-center gap-3" aria-label="ProBites Home">
          <img
            src={LOGO_URL}
            alt="ProBites Signature Logo"
            className="w-12 h-12 object-contain"
            loading="lazy"
          />
          <div className="hidden sm:block">
            <div className="text-xl font-display text-primary leading-none">ProBites</div>
            <div className="text-[10px] tracking-[0.25em] uppercase text-muted-fg mt-0.5">Signature</div>
          </div>
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden md:flex gap-10">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `text-sm text-fg-site/70 transition-colors duration-200 hover:text-primary ${
                  isActive ? "text-primary font-medium" : ""
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* CART BUTTON */}
        <button
          onClick={() => setOpen(true)}
          className="relative inline-flex items-center gap-2 px-4 py-2.5 border border-primary text-primary bg-transparent rounded-sm text-[11px] tracking-[0.2em] uppercase transition-all duration-300 hover:bg-primary hover:text-primary-fg"
          aria-label="Open cart"
        >
          <ShoppingBag size={16} strokeWidth={1.5} />
          <span>Cart</span>
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-accent text-accent-fg text-[10px] font-medium w-5 h-5 rounded-full inline-flex items-center justify-center">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
