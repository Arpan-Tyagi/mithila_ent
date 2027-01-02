const SHARED_PRODUCT_MEDIA_ORIGIN = 'https://www.fabriclicious.com';

/**
 * Resolves relative `/images/products/...` asset paths that live on the shared
 * Fabriclicious media origin so Mithila Enterprises never serves 404 product images.
 * Leaves absolute URLs, `data:` URIs, and Mithila-local `/images/...` assets untouched.
 */
export function resolveProductImage(src?: string | null): string {
  if (!src) return '';
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src;
  if (src.startsWith('/images/products/')) {
    return `${SHARED_PRODUCT_MEDIA_ORIGIN}${src}`;
  }
  return src;
}

/**
 * Returns Mithila Enterprises' B2B wholesale price per meter (INR),
 * falling back to the base retail `price` only if `wholesale_price` is null.
 */
export function getMithilaPrice(variant: {
  wholesale_price?: number | string | null;
  price?: number | string | null;
}): number {
  const wp = variant.wholesale_price;
  if (wp !== null && wp !== undefined && Number(wp) > 0) {
    return Number(wp);
  }
  return Number(variant.price ?? 0);
}

/**
 * Returns Mithila Enterprises' minimum wholesale order quantity in meters (floor 20m).
 */
export function getMithilaMoq(variant: {
  wholesale_moq?: number | string | null;
  min_order_quantity?: number | string | null;
}): number {
  const moq = Number(variant.wholesale_moq ?? 20);
  if (Number.isFinite(moq) && moq >= 20) return moq;
  return 20;
}

export function normalizeMithilaVariant<T extends Record<string, any>>(variant: T): T {
  const images = Array.isArray(variant.images)
    ? variant.images.map((img: string) => resolveProductImage(img)).filter(Boolean)
    : variant.images;

  return {
    ...variant,
    price: getMithilaPrice(variant),
    min_order_quantity: getMithilaMoq(variant),
    images,
  };
}
