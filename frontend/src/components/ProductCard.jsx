import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/lib/api";

export default function ProductCard({ product }) {
  const { add } = useCart();

  if (!product) return null; // safety guard

  const { image_url, name, description, price, available, category } = product;

  return (
    <article className="group flex flex-col hover:shadow-lg transition-shadow duration-300 p-2 rounded-lg bg-card border border-border">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary rounded-md">
        <img
          src={image_url}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {!available && (
          <div className="absolute inset-0 bg-bg-site/80 flex items-center justify-center text-xs tracking-[0.2em] uppercase text-primary">
            Sold out
          </div>
        )}

        {category && (
          <div className="absolute top-3 left-3 text-[10px] tracking-[0.25em] uppercase bg-bg-site/92 text-primary px-2 py-1 rounded-sm shadow-sm">
            {category}
          </div>
        )}
      </div>

      <div className="flex justify-between gap-4 pt-5">
        <div>
          <h3 className="text-lg font-display text-primary leading-snug">{name}</h3>
          <p className="text-[12px] text-muted-fg mt-1 line-clamp-2 max-w-[20ch]">{description}</p>
        </div>

        <div className="font-display text-lg text-primary whitespace-nowrap">
          {formatNaira(price)}
        </div>
      </div>

      <button
        onClick={() => add(product)}
        disabled={!available}
        className="btn btn-outline btn-full mt-4"
      >
        {available ? "Add to bag" : "Unavailable"}
      </button>
    </article>
  );
}
