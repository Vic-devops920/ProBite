import { Link } from "react-router-dom";
import { Phone, MapPin, Mail } from "lucide-react";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { useEffect, useState } from "react";
import { http } from "@/lib/api";

export default function Footer() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    http
      .get("/site-content")
      .then((r) => setContent(r.data))
      .catch(() => setContent({}));
  }, []);

  if (!content) return null;

  return (
    <footer className="bg-primary text-primary-fg mt-32">
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12 py-20 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        {/* BRAND */}
        <div>
          <div className="text-4xl font-display mb-3 text-primary-fg">ProBites</div>
          <p className="text-[11px] tracking-[0.3em] uppercase opacity-80 mb-6">
            …{content.tagline || "Delicious moments, beautifully crafted"}
          </p>
          <p className="opacity-70 max-w-[440px] text-sm leading-relaxed">
            Premium snacks, cakes and parfaits — handcrafted with love in Abuja
            and delivered to your door.
          </p>
        </div>

        {/* EXPLORE */}
        <div>
          <h3 className="text-inherit font-inherit text-[11px] tracking-[0.25em] uppercase opacity-60 mb-4 font-medium">Explore</h3>
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            <li className="flex items-start gap-2 text-sm opacity-90"><Link to="/shop" className="hover:underline">Shop</Link></li>
            <li className="flex items-start gap-2 text-sm opacity-90"><Link to="/about" className="hover:underline">About</Link></li>
            <li className="flex items-start gap-2 text-sm opacity-90"><Link to="/contact" className="hover:underline">Contact</Link></li>
            <li className="flex items-start gap-2 text-sm opacity-90"><Link to="/admin/login" className="hover:underline">Admin</Link></li>
          </ul>
        </div>

        {/* VISIT */}
        <div>
          <h3 className="text-inherit font-inherit text-[11px] tracking-[0.25em] uppercase opacity-60 mb-4 font-medium">Visit</h3>
          <ul className="list-none p-0 m-0 flex flex-col gap-3">
            <li className="flex items-start gap-2 text-sm opacity-90">
              <MapPin size={14} strokeWidth={1.5} />
              <span>{content.business_address || "Abuja, Nigeria"}</span>
            </li>

            <li className="flex items-start gap-2 text-sm opacity-90">
              <Phone size={14} strokeWidth={1.5} />
              <span>{content.business_phone || "N/A"}</span>
            </li>

            <li className="flex items-start gap-2 text-sm opacity-90">
              <Mail size={14} strokeWidth={1.5} />
              <span>{content.business_email || "N/A"}</span>
            </li>

            <li className="flex gap-4 items-center mt-2">
              {content.instagram && (
                <a
                  href={`https://instagram.com/${content.instagram}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="hover:opacity-80"
                >
                  <FaInstagram size={18} />
                </a>
              )}

              {content.facebook && (
                <a
                  href={`https://facebook.com/${content.facebook}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="hover:opacity-80"
                >
                  <FaFacebook size={18} />
                </a>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 py-6 text-xs opacity-60 flex justify-between gap-2 flex-wrap max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div>© {new Date().getFullYear()} ProBites Signature. All rights reserved.</div>
        <div>Bites that speak class.</div>
      </div>
    </footer>
  );
}
