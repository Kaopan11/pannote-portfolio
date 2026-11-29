import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";

type Props = {
  product: Product;
};

// Show the price, or a placeholder while the price is unknown.
function priceLabel(price: string) {
  if (price === "") {
    return "฿ — (TBD)";
  }
  return price;
}

// Show one digital product. The buy button stays off while it is coming soon.
export function ProductCard({ product }: Props) {
  // A coming-soon product cannot be bought yet.
  const waiting = product.status === "coming-soon";

  return (
    <article className="flex w-96 shrink-0 flex-col gap-3 rounded-2xl border border-border bg-card p-4">
      {/* Show the platform and the waiting badge. */}
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-sky">{product.platform}</p>
        {waiting ? (
          <span className="badge-soon rounded-full px-2 py-0.5 text-xs font-medium">
            Coming soon
          </span>
        ) : null}
      </div>
      {/* Hold the picture space until a cover exists. */}
      <div className="h-36 w-full rounded-xl bg-section" aria-hidden="true" />
      {/* Show the name, description, price, and buy button. */}
      <h3 className="text-base font-semibold text-text">{product.name}</h3>
      <p className="text-sm text-muted">{product.description}</p>
      <div className="mt-auto flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-text">{priceLabel(product.price)}</p>
        <Button href={product.buyUrl || undefined} disabled={waiting || product.buyUrl === ""}>
          ซื้อเลย
        </Button>
      </div>
    </article>
  );
}
