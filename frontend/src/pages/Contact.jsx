import { useEffect, useState } from "react";
import { http } from "@/lib/api";
import { Phone, Mail, MapPin, Clock3 } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";


export default function Contact() {
  const [content, setContent] = useState(null);

  useEffect(() => {
    http.get("/site-content").then((r) => setContent(r.data));
  }, []);

  if (!content) return null;

  const address = content.business_address || "Abuja, Nigeria";
  const mapQuery = encodeURIComponent(address);
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <div className="container py-24 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
      <div className="mb-16 max-w-[640px]">
        <div className="eyebrow mb-3 block">Contact</div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-primary leading-[0.95] tracking-tight">
          Let&apos;s plan something delicious.
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="flex flex-col gap-8">
          <Row
            icon={<Phone strokeWidth={1.5} size={18} />}
            label="Call us"
            value={content.business_phone || "Not available"}
            href={content.business_phone ? `tel:${content.business_phone}` : null}
          />

          <Row
            icon={<Mail strokeWidth={1.5} size={18} />}
            label="Email"
            value={content.business_email || "Not available"}
            href={content.business_email ? `mailto:${content.business_email}` : null}
          />

          <Row
            icon={<MapPin strokeWidth={1.5} size={18} />}
            label="Visit"
            value={address}
          />

         <Row
            icon={<Clock3 strokeWidth={1.5} size={18} />}
            label="Hours"
            value="Mon – Sat, 9am – 7pm"
         />


          <div>
            <div className="eyebrow mb-4">Follow</div>

            <div className="flex gap-4 flex-wrap">
              {content.instagram && (
                <a
                  href={`https://instagram.com/${content.instagram}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 border border-border px-5 py-3 rounded-sm text-[11px] tracking-[0.2em] uppercase hover:border-primary hover:text-primary transition-colors"
                >
                  <FaInstagram size={16} />
                  @{content.instagram}
                </a>
              )}

              {content.facebook && (
                <a
                  href={`https://facebook.com/${content.facebook}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 border border-border px-5 py-3 rounded-sm text-[11px] tracking-[0.2em] uppercase hover:border-primary hover:text-primary transition-colors"
                >
                  <FaFacebook size={16} />
                  {content.facebook}
                </a>
              )}

            </div>
          </div>
        </div>

        <div className="aspect-[4/3] lg:aspect-auto lg:min-h-[500px] rounded-sm overflow-hidden border border-border">
          <iframe
            title="ProBites Signature location"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

function Row({ icon, label, value, href }) {
  const body = (
    <>
      <div className="icon-box">{icon}</div>
      <div>
        <div className="text-[10px] tracking-[0.25em] uppercase text-muted-fg">{label}</div>
        <div className="font-display text-2xl text-primary mt-1">{value}</div>
      </div>
    </>
  );

  return (
    <div className="flex gap-4 items-start">
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className="flex gap-4 items-start transition-opacity hover:opacity-85">
          {body}
        </a>
      ) : (
        body
      )}
    </div>
  );
}
