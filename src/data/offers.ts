/**
 * ✏️ OFFERS: real promotions only, with a real end time. The offer bar and the product note show an offer only while
 * it is running, and hide it by themselves when it ends (no redeploy needed). Never add an offer that is not actually
 * honoured, or an end time that is moved again and again: a fake countdown misleads customers.
 *
 * `endsAt` uses UAE time (+04:00). `productIds` are the products the offer applies to (ids from data/products.ts).
 */
export type Offer = {
  id: string;
  /** Short and specific, e.g. "10% off all MALM beds". */
  headline: string;
  /** Optional shorter wording for very narrow phones, e.g. "10% off MALM beds". */
  shortHeadline?: string;
  /** Where the banner's button goes. */
  href: string;
  cta: string;
  startsAt?: string;
  endsAt: string;
  /** How the end is written for people, e.g. "31 Dec 2026, 11:59 pm (UAE time)". */
  endsLabel: string;
  productIds: string[];
};

export const offers: Offer[] = [
  {
    // Requested by the owner on 22 Dec 2026.
    id: "malm-10-dec-2026",
    headline: "10% off all MALM beds",
    shortHeadline: "10% off MALM beds",
    href: "/products/ikea-malm-bed",
    cta: "Shop MALM beds",
    endsAt: "2026-12-31T23:59:00+04:00",
    endsLabel: "31 Dec 2026, 11:59 pm (UAE time)",
    productIds: ["malm-bed"],
  },
];

/** The offer running at `now`, if any. */
export function activeOffer(now: number, productId?: string) {
  return offers.find(
    (o) =>
      (!o.startsAt || Date.parse(o.startsAt) <= now) &&
      Date.parse(o.endsAt) > now &&
      (!productId || o.productIds.includes(productId)),
  );
}
