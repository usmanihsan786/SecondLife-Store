"use client";

import { activeOffer } from "@/data/offers";
import { useNow } from "@/lib/use-now";

/**
 * The running offer for this product (data/offers.ts), shown next to the price. It checks the clock in the browser,
 * so it disappears when the offer ends, even on a page built earlier. Shown only after the page is running, to avoid
 * a server/browser mismatch around the end time.
 */
export function OfferNote({ productId }: { productId: string }) {
  const now = useNow(60_000);

  const offer = now === null ? undefined : activeOffer(now, productId);
  if (!offer) return null;
  return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-accent-strong/10 px-3 py-2 text-sm text-ink">
      <span className="rounded-full bg-accent-strong px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white">
        Offer
      </span>
      <span>
        <strong className="font-medium">{offer.headline}</strong> until {offer.endsLabel}. Mention it when you message us.
      </span>
    </p>
  );
}
