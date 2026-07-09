import { useEffect, useState, useMemo } from "react";
import { http } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [active, setActive] = useState("All");

  useEffect(() => {
    http.get("/products").then((r) => setProducts(r.data || []));
    http.get("/categories").then((r) =>
      setCategories(["All", ...(r.data || [])])
    );
  }, []);

  const filtered = useMemo(() => {
    if (active === "All") return products;
    return products.filter((p) => p.category === active);
  }, [products, active]);

  return (
    <div className="container py-12 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
      {/* HEADER */}
      <div className="mb-12 max-w-[640px]">
        <div className="eyebrow mb-3 block">The menu</div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-primary leading-[0.95] tracking-tight">
          Every bite,
          <br />
          a small celebration.
        </h1>
      </div>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-2 pb-6 border-b border-border mb-12">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-5 py-2 border text-[11px] tracking-[0.2em] uppercase rounded-sm transition-all duration-200 ${
              active === c
                ? "bg-primary text-primary-fg border-primary"
                : "border-border text-primary bg-transparent hover:border-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* PRODUCT GRID */}
      {filtered.length === 0 ? (
        <div className="text-center py-24 text-muted-fg">
          No products in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
