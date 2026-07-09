import { useEffect, useState, useCallback, useRef } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { http, formatNaira } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { Check, AlertCircle, Loader2 } from "lucide-react";

export default function CheckoutSuccess() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");

  const [status, setStatus] = useState("checking");
  const [info, setInfo] = useState(null);

  const { clear } = useCart();
  const clearedRef = useRef(false); // prevent double-clear

  const poll = useCallback(
    async (attempt = 0) => {
      if (!sessionId) {
        setStatus("error");
        return;
      }

      if (attempt >= 10) {
        setStatus("error");
        return;
      }

      try {
        const { data } = await http.get(`/checkout/status/${sessionId}`);
        setInfo(data);

        if (data.payment_status === "paid") {
          setStatus("paid");

          if (!clearedRef.current) {
            clear();
            clearedRef.current = true;
          }

          return;
        }

        if (data.status === "expired") {
          setStatus("expired");
          return;
        }

        // Continue polling
        setTimeout(() => poll(attempt + 1), 2000);
      } catch {
        setStatus("error");
      }
    },
    [sessionId, clear]
  );

  useEffect(() => {
    poll(0);

    return () => {
      // cleanup: prevent polling after unmount
      clearedRef.current = true;
    };
  }, [poll]);

  return (
    <div className="container min-h-[60vh] flex items-center justify-center py-24">
      <div className="max-w-[500px] w-full text-center bg-card border border-border p-12 rounded-sm shadow-md">
        {status === "checking" && (
          <>
            <Loader2
              size={48}
              strokeWidth={1.5}
              className="spin mx-auto mb-6 text-primary"
            />
            <h1 className="text-3xl font-display mb-3 text-primary">Confirming your payment…</h1>
            <p className="text-sm text-muted-fg">
              Hold tight, this only takes a moment.
            </p>
          </>
        )}

        {status === "paid" && (
          <>
            <div className="w-16 h-16 rounded-full bg-primary text-primary-fg mx-auto mb-6 flex items-center justify-center shadow-inner">
              <Check size={28} strokeWidth={2} />
            </div>

            <h1 className="text-4xl font-display mb-3 text-primary">Thank you!</h1>

            <p className="text-sm text-muted-fg mb-6">
              Your order has been received. We&apos;ll reach out shortly to confirm delivery details.
            </p>

            {info?.amount_total != null && (
              <div className="font-display text-3xl text-primary mb-8">
                {formatNaira(info.amount_total)}
              </div>
            )}

            <Link to="/shop" className="btn btn-primary">
              Continue shopping
            </Link>
          </>
        )}

        {(status === "expired" || status === "error") && (
          <>
            <AlertCircle
              size={48}
              strokeWidth={1.5}
              className="mx-auto mb-6 text-destructive"
            />

            <h1 className="text-3xl font-display mb-3 text-primary">
              {status === "expired" ? "Session expired" : "Something went wrong"}
            </h1>

            <p className="text-sm text-muted-fg mb-6">
              Please try placing your order again.
            </p>

            <Link to="/shop" className="btn btn-primary">
              Back to shop
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
