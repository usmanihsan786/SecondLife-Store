import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { sizes, type SizeId } from "@/data/options";
import { getProducts } from "@/lib/catalog";

/** The four standard IKEA mattress sizes, with the names shoppers search for. */
const choices: { id: SizeId; name: string }[] = [
  { id: "90x200", name: "Single" },
  { id: "140x200", name: "Double" },
  { id: "160x200", name: "Queen" },
  { id: "180x200", name: "King" },
];

/** A to-scale bed seen from above: the width follows the mattress width, so the four sizes compare at a glance. */
function BedIcon({ widthCm }: { widthCm: number }) {
  const w = Math.round((widthCm / 180) * 40);
  const x = (48 - w) / 2;
  return (
    <svg viewBox="0 0 48 44" aria-hidden="true" className="h-9 w-10 shrink-0 text-accent-strong sm:h-11 sm:w-12">
      <rect x={x} y="2" width={w} height="40" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x={x + 3} y="6" width={w - 6} height="7" rx="2" fill="currentColor" opacity="0.18" />
    </svg>
  );
}

/**
 * Shop used IKEA beds by size, right under the hero. Each tile opens the beds page filtered to that size
 * (the same /beds?size=… links the beds page already uses) and shows how many beds in that size are available now.
 */
export function SizeChooser() {
  const beds = getProducts().filter((p) => p.category === "beds" || p.category === "storage-beds");
  const available = (size: SizeId) => beds.flatMap((p) => p.variants).filter((v) => v.size === size && v.availability === "available").length;

  return (
    <section aria-labelledby="size-chooser" className="border-b border-line bg-surface py-10 sm:py-12">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent-strong">Every bed comes with an IKEA mattress</p>
            <h2 id="size-chooser" className="mt-2 font-display text-[1.75rem] leading-tight text-ink sm:text-[2.125rem]">
              Shop beds by size
            </h2>
          </div>
          <Link href="/guides/ikea-bed-sizes-uae" className="text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
            Not sure? IKEA bed sizes explained
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {choices.map(({ id, name }) => {
            const count = available(id);
            return (
              <li key={id}>
                <Link
                  href={`/beds?size=${id}`}
                  className="group flex h-full items-center gap-2.5 rounded-[var(--radius-card)] border border-line bg-paper p-3.5 transition-[border-color,box-shadow] hover:border-ink hover:shadow-sm sm:gap-4 sm:p-5"
                >
                  <BedIcon widthCm={Number(id.split("x")[0])} />
                  <span className="min-w-0">
                    <span className="block font-display text-[1.375rem] leading-tight text-ink sm:text-[1.5rem]">{name}</span>
                    <span className="block whitespace-nowrap text-sm text-muted">{sizes[id].label}</span>
                    <span className={`mt-1 block text-[0.8125rem] font-medium ${count ? "text-ok" : "text-sold"}`}>
                      {count ? `${count} available` : "Ask us"}
                      <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
