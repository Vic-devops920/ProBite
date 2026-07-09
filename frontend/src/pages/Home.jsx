import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { http } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import { ArrowRight, Star, Sparkles } from "lucide-react";

const LOGO =
  "https://customer-assets.emergentagent.com/job_59822a32-15c9-4c0f-ab9f-cf5961e49efd/artifacts/htl2ghme_PROBITES%20SIGNATURE_STICKER.png";

const HERO_IMG =
  "https://customer-assets.emergentagent.com/job_59822a32-15c9-4c0f-ab9f-cf5961e49efd/artifacts/a8dt4cg4_WhatsApp%20Image%202026-05-18%20at%2014.37.06.jpeg";

const ABOUT_IMG =
  "https://images.unsplash.com/photo-1709837167684-47d7ccf0ed89?crop=entropy&cs=srgb&fm=jpg&q=85";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [content, setContent] = useState(null);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    http.get("/products", { params: { featured: true } }).then((r) => setProducts(r.data));
    http.get("/site-content").then((r) => setContent(r.data));
    http.get("/testimonials").then((r) => setTestimonials(r.data));
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 py-12 lg:py-20 items-center max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 container">
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-primary/70 mb-8">
              <Sparkles size={14} strokeWidth={1.5} className="text-accent" />
              {content?.hero_eyebrow || "Premium Bites · Made in Abuja"}
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-primary leading-[0.95] tracking-tight mb-8">
              {content?.hero_title || "Bites that speak class."}
            </h1>

            <p className="text-lg text-muted-fg max-w-[440px] mb-10 leading-relaxed">
              {content?.hero_subtitle || "Handcrafted bites delivered with love across Abuja."}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn btn-primary">
                {content?.hero_cta || "Order Now"} <ArrowRight size={14} strokeWidth={1.5} />
              </Link>

              <Link to="/about" className="btn btn-outline">Our story</Link>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-[440px] mt-12">
              <div>
                <div className="font-display text-3xl text-primary">7</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-muted-fg">Categories</div>
              </div>
              <div>
                <div className="font-display text-3xl text-primary">500+</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-muted-fg">Happy bites</div>
              </div>
              <div>
                <div className="font-display text-3xl text-primary">Abuja</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-muted-fg">Delivered</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-[-16px] bg-secondary/40 rounded-full blur-[40px]" />
            <div className="relative aspect-square rounded-full overflow-hidden border-[10px] border-card shadow-lg">
              <img src={HERO_IMG} alt="ProBites Signature Hero" className="w-full h-full object-cover" />
            </div>

            <div className="absolute bottom-[-24px] left-[-24px] bg-card border border-border p-4 flex items-center gap-3 rounded-sm shadow-lg">
              <img
                src={LOGO}
                alt="ProBites Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="eyebrow">Premium</div>
                <div className="font-display text-primary text-lg">
                  Made with love
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MARQUEE */}
        <div className="border-y border-border bg-secondary/40 overflow-hidden py-5">
          <div className="marquee-track font-display text-2xl text-primary/80">
            {["Cake", "Small Chops", "Chinchin", "Peanuts", "Yoghurt", "Cake Parfait", "Fruit Parfait"]
              .flatMap((w) => [w, w])
              .map((w, i) => (
                <span key={i} className="flex items-center gap-12">
                  {w} <span className="text-accent">✦</span>
                </span>
              ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 container">
        <div className="flex flex-col gap-4 mb-16 items-start md:flex-row md:justify-between md:items-end">
          <div>
            <div className="eyebrow mb-3 block">The Signature Edit</div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-primary leading-tight">
              Our most-loved bites,
              <br />
              beautifully boxed.
            </h2>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-primary text-[11px] tracking-[0.25em] uppercase hover:opacity-85 transition-opacity"
          >
            View full menu <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {products.length > 0 ? (
            products.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <p className="muted">No featured products available.</p>
          )}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-secondary/30">
        <div className="py-24 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 container grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="aspect-[4/5] relative overflow-hidden rounded-sm">
            <img src={ABOUT_IMG} alt="ProBites Founder" className="w-full h-full object-cover" />
          </div>

          <div>
            <div className="eyebrow mb-3 block">The maker</div>
            <h2 className="text-4xl md:text-5xl font-display text-primary mb-6">{content?.about_title || "Our Story"}</h2>

            <p className="text-muted-fg leading-relaxed mb-8 max-w-[520px]">
              {content?.about_body ||
                "ProBites Signature was born from a passion for handcrafted treats made with love."}
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-primary text-[11px] tracking-[0.25em] uppercase border-b border-primary pb-1 hover:opacity-85 transition-opacity"
            >
              Read full story <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 container">
        <div className="text-center mb-16">
          <div className="eyebrow mb-3 block">Whispers from happy tables</div>
          <h2 className="text-4xl md:text-5xl font-display text-primary">Loved across Abuja</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((t) => (
            <figure key={t.id} className="bg-card border border-border p-8 rounded-sm flex flex-col">
              <div className="text-accent flex gap-0.5 mb-4">
                {Array.from({ length: t.rating || 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              <blockquote className="font-display text-[19px] text-primary leading-snug mb-6 flex-1">"{t.quote}"</blockquote>

              <figcaption className="flex items-center gap-3 pt-4 border-t border-border mt-auto">
                {t.image_url && (
                  <img src={t.image_url} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                )}
                <div>
                  <div className="text-sm text-primary font-medium">{t.name}</div>
                  <div className="text-[11px] tracking-[0.2em] uppercase text-muted-fg">{t.location}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 container pb-24">
        <div className="bg-primary text-primary-fg py-20 px-8 rounded-sm text-center">
          <div className="text-[11px] tracking-[0.3em] uppercase opacity-70 mb-4">Order with a tap</div>

          <h2 className="text-4xl md:text-6xl font-display text-white mb-6">Hungry yet?</h2>

          <p className="opacity-85 max-w-[440px] mx-auto mb-10 text-sm">
            Browse the full menu and have ProBites delivered to your address in Abuja today.
          </p>

          <Link to="/shop" className="btn btn-accent">
            Shop the menu <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}
