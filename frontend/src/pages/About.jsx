import { useEffect, useState } from "react";
import { http } from "@/lib/api";

const ABOUT_IMG =
  "https://res.cloudinary.com/deciigiyk/image/upload/v1782681954/chef_4_uzclya.png";

export default function About() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    http.get("/site-content").then((r) => setContent(r.data));
  }, []);

  const facts = [
    { k: "Made", v: "Daily" },
    { k: "Ingredients", v: "Premium" },
    { k: "Delivery", v: "Abuja-wide" },
    { k: "Custom orders", v: "Welcome" },
    { k: "Events", v: "Catered" },
    { k: "Made with", v: "Love" },
  ];

  return (
    <div className="container py-24 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* LEFT SIDE */}
        <div>
          <div className="eyebrow mb-3 block">About ProBites Signature</div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-primary leading-[0.95] tracking-tight mb-8">
            Premium bites,
            <br />
            professional taste.
          </h1>

          <div className="flex flex-col gap-5 text-muted-fg leading-relaxed">
            <p>
              {content?.about_body ||
                "At ProBites Signature, every bite is crafted with care, consistency and a passion for premium flavour."}
            </p>

            <p>
              From our kitchen in Kadokushi, Abuja, we craft each cake, parfait
              and snack with meticulous attention — using only quality
              ingredients and recipes refined over years of feeding families,
              friends and celebrations.
            </p>

            <p>
              Our signature is a balance of indulgence and elegance: small chops
              that crackle, parfaits that glisten, peanuts that snap, and cakes
              that you’ll remember long after the last slice.
            </p>
          </div>

          {/* FACTS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-12">
            {facts.map((f, i) => (
              <div key={i} className="border-l-2 border-accent pl-4">
                <div className="text-[10px] tracking-[0.25em] uppercase text-muted-fg">{f.k}</div>
                <div className="font-display text-xl text-primary mt-1">{f.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-md">
          <img src={ABOUT_IMG} alt="ProBites Founder" className="w-full h-full object-cover" />

          <div className="absolute bottom-6 left-6 right-6 bg-bg-site/95 backdrop-blur-xs p-5 rounded-sm border border-border shadow-md">
            <div className="eyebrow">Founder</div>

            <div className="font-display text-2xl text-primary mt-1">
              Madame ProBites
            </div>

            <p className="text-xs text-muted-fg mt-1">
              Pastry chef · Abuja, Nigeria
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
