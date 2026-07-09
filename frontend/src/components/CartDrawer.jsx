import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatNaira, http, formatApiError } from "@/lib/api";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";

export default function CartDrawer() {
  const { items, open, setOpen, updateQty, remove, total, count } = useCart();

  const [checkoutMode, setCheckoutMode] = useState(false);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  if (!open) return null;

  const close = () => {
    setOpen(false);
    setCheckoutMode(false);
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    setBusy(true);

    try {
      const payload = {
        items: items.map((i) => ({
          product_id: i.product_id,
          quantity: i.quantity,
        })),
        customer_name: form.name,
        customer_phone: form.phone,
        customer_email: form.email,
        customer_address: form.address,
        origin_url: window.location.origin,
      };

      const { data } = await http.post("/checkout/session", payload);

      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error("Could not start checkout");
      }
    } catch (err) {
      toast.error(formatApiError(err?.response?.data?.detail) || "Checkout failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[100] transition-opacity duration-200" onClick={close} />

      <aside className="fixed top-0 right-0 bottom-0 w-full max-w-[440px] bg-bg-site z-[101] p-8 flex flex-col shadow-2xl overflow-y-auto">
        <button 
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-muted-fg hover:text-primary transition-colors" 
          onClick={close} 
          aria-label="Close"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <h2 className="text-3xl font-display text-primary mb-1">
          {checkoutMode ? "Your details" : "Your Bag"}
        </h2>

        <p className="text-[11px] tracking-[0.2em] uppercase text-muted-fg mb-6">
          {count} {count === 1 ? "item" : "items"}
        </p>

        {!checkoutMode ? (
          <>
            <div className="flex-1 overflow-y-auto pr-1">
              {items.length === 0 && (
                <div className="text-center py-20 text-muted-fg">
                  <ShoppingBag
                    size={32}
                    strokeWidth={1}
                    className="mx-auto mb-3 opacity-50"
                  />
                  Your bag is empty
                </div>
              )}

              {items.map((it) => (
                <div key={it.product_id} className="flex gap-4 pb-4 border-b border-border mb-4">
                  <img src={it.image_url} alt={it.name} className="w-20 h-20 object-cover rounded-sm flex-shrink-0" />

                  <div className="flex-1">
                    <div className="font-display text-lg text-primary mb-1">{it.name}</div>
                    <div className="text-xs text-muted-fg mb-2">{formatNaira(it.price)}</div>

                    <div className="flex items-center gap-2">
                      <button
                        className="w-7 h-7 border border-border flex items-center justify-center rounded-sm hover:border-primary hover:text-primary transition-colors"
                        onClick={() => updateQty(it.product_id, it.quantity - 1)}
                      >
                        <Minus size={12} />
                      </button>

                      <span className="px-2 text-sm">{it.quantity}</span>

                      <button
                        className="w-7 h-7 border border-border flex items-center justify-center rounded-sm hover:border-primary hover:text-primary transition-colors"
                        onClick={() => updateQty(it.product_id, it.quantity + 1)}
                      >
                        <Plus size={12} />
                      </button>

                      <button
                        className="w-7 h-7 border border-border flex items-center justify-center rounded-sm hover:border-primary hover:text-primary transition-colors ml-auto"
                        onClick={() => remove(it.product_id)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="text-sm font-medium text-primary self-start whitespace-nowrap">
                    {formatNaira(it.price * it.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-6 mt-4">
              <div className="flex justify-between items-baseline mb-6">
                <span className="text-[11px] tracking-[0.2em] uppercase text-muted-fg">Subtotal</span>
                <span className="font-display text-2xl text-primary">{formatNaira(total)}</span>
              </div>

              <button
                onClick={() => setCheckoutMode(true)}
                disabled={items.length === 0}
                className="btn btn-primary btn-full"
              >
                Proceed to checkout
              </button>
            </div>
          </>
        ) : (
          <form
            onSubmit={handleCheckout}
            className="flex flex-col flex-1 gap-4 mt-2"
          >
            <div>
              <label className="label">Full name</label>
              <input
                required
                className="input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label className="label">Phone</label>
              <input
                required
                className="input"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <div>
              <label className="label">Email</label>
              <input
                required
                type="email"
                className="input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label className="label">Delivery address</label>
              <input
                required
                className="input"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>

            <div className="border-t border-border pt-6 mt-auto">
              <div className="flex justify-between items-baseline mb-6">
                <span className="text-[11px] tracking-[0.2em] uppercase text-muted-fg">Total</span>
                <span className="font-display text-2xl text-primary">{formatNaira(total)}</span>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="btn btn-primary btn-full"
              >
                {busy ? "Redirecting…" : "Pay securely"}
              </button>

              <button
                type="button"
                onClick={() => setCheckoutMode(false)}
                className="w-full mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-fg hover:text-primary transition-colors text-center"
              >
                ← Back to bag
              </button>
            </div>
          </form>
        )}
      </aside>
    </>
  );
}
