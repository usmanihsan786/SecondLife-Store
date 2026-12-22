"use client";

import Link from "next/link";
import { activeOffer } from "@/data/offers";
import { LOADED_AT, useNow } from "@/lib/use-now";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
const two = (n: number) => String(n).padStart(2, "0");

/** One countdown unit, e.g. "04h". Tabular digits, so the bar never shifts as the numbers change. */
function Unit({ value, label }: { value: string; label: string }) {
  return (
    <span className="inline-flex items-baseline gap-0.5">
      <span className="tabular-nums font-semibold text-white">{value}</span>
      <span className="text-[0.6875rem] text-white/70">{label}</span>
    </span>
  );
}

/**
 * A real, time-limited offer (data/offers.ts) with a live countdown, above the header. It appears only while the offer
 * runs and removes itself at the end time, so a finished offer is never shown, even on an old cached page.
 * The server HTML already contains the bar (for an offer running at build time), so it does not push the page down
 * when it loads; the countdown digits fill in once the page runs in the browser, in a space of fixed width.
 */
export function OfferBar() {
  const now = useNow(1000);
  const offer = activeOffer(now ?? LOADED_AT);
  if (!offer) return null;
  const left = now === null ? null : parts(Date.parse(offer.endsAt) - now);

  return (
    // The whole bar is one link, so it is an easy tap target on phones and stays a single line there.
    <Link
      href={offer.href}
      aria-label={`${offer.headline}, until ${offer.endsLabel}. ${offer.cta}`}
      className="group block bg-accent-strong text-white transition-colors hover:bg-[#6c5a40]"
    >
      <div className="mx-auto flex h-10 max-w-[90rem] items-center justify-center gap-3 px-4 text-[0.8125rem] sm:gap-4 sm:px-6 lg:px-10">
        <span className="hidden shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] sm:inline">
          Limited offer
        </span>
        <span className="truncate font-medium">
          <span className="min-[380px]:hidden">{offer.shortHeadline ?? offer.headline}</span>
          <span className="hidden min-[380px]:inline">{offer.headline}</span>
        </span>
        <span className="hidden shrink-0 text-white/75 lg:inline">until {offer.endsLabel}</span>
        <span className="inline-flex shrink-0 items-baseline gap-1.5" aria-hidden="true">
          <span className="hidden text-white/75 sm:inline">Ends in</span>
          <span className="inline-flex min-w-[8.75rem] items-baseline gap-1.5">
            {left ? (
              <>
                <Unit value={String(left.d)} label="d" />
                <Unit value={two(left.h)} label="h" />
                <Unit value={two(left.m)} label="m" />
                <Unit value={two(left.s)} label="s" />
              </>
            ) : null}
          </span>
        </span>
        <span className="hidden shrink-0 font-medium underline decoration-white/50 underline-offset-4 group-hover:decoration-white md:inline">
          {offer.cta}
        </span>
        <span aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </div>
    </Link>
  );
}
