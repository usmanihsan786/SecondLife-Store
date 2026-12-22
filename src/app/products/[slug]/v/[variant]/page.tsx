import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/catalog";
import { productMetadata, ProductPageContent } from "../../product-page";

/**
 * The share version of a product page for one colour and size. It is never linked: src/proxy.ts serves it in place
 * of /products/[slug]?color=…&size=…, so the address bar, the canonical (the product page) and the page itself stay
 * the same, while WhatsApp and other link previews get that variant's own photo and name.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts()
    .filter((p) => p.variants.length > 1)
    .flatMap((p) => p.variants.map((v) => ({ slug: p.slug, variant: v.id })));
}

function find(slug: string, variantId: string) {
  const product = getProductBySlug(slug);
  const variant = product?.variants.find((v) => v.id === variantId);
  return product && variant ? { product, variant } : null;
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]/v/[variant]">): Promise<Metadata> {
  const { slug, variant } = await params;
  const found = find(slug, variant);
  return found ? productMetadata(found.product, found.variant) : {};
}

export default async function ProductVariantSharePage({ params }: PageProps<"/products/[slug]/v/[variant]">) {
  const { slug, variant } = await params;
  const found = find(slug, variant);
  if (!found) notFound();
  return <ProductPageContent product={found.product} />;
}
