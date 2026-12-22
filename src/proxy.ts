import { NextResponse, type NextRequest } from "next/server";
import { products } from "@/data/products";
import { variantFromParams, variantId } from "@/lib/product-utils";

/**
 * Product links shared on WhatsApp carry the chosen colour and size, e.g. /products/ikea-malm-bed?color=black&size=180x200.
 * Product pages are prebuilt once per product, so on their own every link previewed with the same cover photo.
 * This serves the prebuilt share version of that exact variant instead (app/products/[slug]/v/[variant]), whose
 * link preview shows the variant's own photo. It is a rewrite: the address bar, the canonical and the page are
 * unchanged. Links without a valid colour or size, and products with one variant, are left alone.
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (!searchParams.has("color") && !searchParams.has("size") && !searchParams.has("variant")) return NextResponse.next();

  const slug = pathname.split("/")[2];
  const product = products.find((p) => p.slug === slug);
  if (!product || product.variants.length < 2) return NextResponse.next();

  const variant = variantFromParams(product, searchParams);
  if (!variant) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/products/${slug}/v/${variantId(variant)}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: "/products/:slug",
};
