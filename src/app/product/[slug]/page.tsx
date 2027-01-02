import { createPublicClient } from '@/lib/supabase/public';
import { jsonLd } from '@/lib/json-ld';
import { notFound } from 'next/navigation';
import ProductBuyBox from './ProductBuyBox';
import { getSwatchSettings } from '@/lib/dal/swatch-credit';
import { Metadata } from 'next';
import BackgroundPattern from '@/components/vectors/BackgroundPattern';
import { MotionDiv } from '@/components/Motion';
import ProductImage from '@/components/ProductImage';
import { getSiteUrl } from '@/lib/site-url';
import { normalizeMithilaVariant } from '@/lib/wholesale-pricing';

export const revalidate = 3600;

// schema.org Offer.priceValidUntil: one year ahead. Kept outside the component
// so render stays pure (react-hooks/purity); the page is regenerated hourly.
function oneYearFromToday(): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().split('T')[0];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const siteUrl = getSiteUrl();
  const supabase = createPublicClient();
  const { data: dbProduct } = await supabase
    .from('products')
    .select('title, description, gsm, composition, product_variants(price, wholesale_price, wholesale_moq, images)')
    .eq('slug', slug)
    .single();

  const product = dbProduct
    ? {
        ...dbProduct,
        product_variants: Array.isArray(dbProduct.product_variants)
          ? dbProduct.product_variants.map(normalizeMithilaVariant)
          : [],
      }
    : null;

  if (!product) return { title: 'Product Not Found' };

  const firstVariant = product.product_variants?.[0];
  const price = Number(firstVariant?.price ?? 0);
  const moq = Number(firstVariant?.min_order_quantity ?? 20);
  const gsmLabel = product.gsm ? ` (${product.gsm} GSM)` : '';
  // Strip color/dash suffix when needed so <title> stays crisp (~50-62 chars) with layout suffix
  const baseName = product.title.split('—')[0].trim();
  const shortName = baseName.length > 38 ? `${baseName.slice(0, 35).trim()}…` : baseName;
  const title = `${shortName}${gsmLabel} Wholesale`;

  const compText = product.composition ? `${product.composition} • ` : '';
  const priceText = price > 0 ? `₹${price}/m ` : '';
  const rawDesc = `${compText}${product.gsm ? `${product.gsm} GSM • ` : ''}${priceText}(MOQ ${moq}m) wholesale fabric roll. GST 5% invoicing, 48h Delhi dispatch, 14-day uncut returns.`;
  const description = rawDesc.length > 158 ? `${rawDesc.slice(0, 155).trim()}...` : rawDesc;

  const url = `${siteUrl}/product/${slug}`;
  const firstImage = firstVariant?.images?.[0] || '/images/logo.png';
  const imageUrl = firstImage.startsWith('http') ? firstImage : `${siteUrl}${firstImage}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | Mithila Enterprises`,
      description,
      url,
      images: [{ url: imageUrl, alt: product.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Mithila Enterprises`,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = createPublicClient();
  
  // Fetch product and its variants
  const { data: dbProduct } = await supabase
    .from('products')
    .select('*, product_variants(*), categories!products_category_id_fkey(name)')
    .eq('slug', slug)
    .single();

  const product = dbProduct
    ? {
        ...dbProduct,
        product_variants: Array.isArray(dbProduct.product_variants)
          ? dbProduct.product_variants.map(normalizeMithilaVariant)
          : [],
      }
    : null;

  if (!product) {
    notFound();
  }
  const swatch = await getSwatchSettings();

  let subcategoryName = null;
  if (product.subcategory_id) {
    const { data: subcat } = await supabase.from('categories').select('name').eq('id', product.subcategory_id).single();
    if (subcat) subcategoryName = subcat.name;
  }

  // For simplicity, we auto-select the first variant if there's no complex variant switcher built yet
  const defaultVariant = product.product_variants[0];

  if (!defaultVariant) {
    return <div className="py-24 text-center">Product is unavailable.</div>;
  }

  const siteUrl = getSiteUrl();
  const variantImages = Array.isArray(defaultVariant.images) && defaultVariant.images.length > 0
    ? defaultVariant.images.map((img: string) => (img.startsWith('http') ? img : `${siteUrl}${img}`))
    : [`${siteUrl}/images/logo.png`];
  const moqMeters = Number(defaultVariant.min_order_quantity ?? 20);
  const unitPrice = Number(defaultVariant.price ?? 0);
  const baseRollValue = Math.round(unitPrice * moqMeters);
  const gstRate = Number(product.gst_rate ?? 5);
  const gstAmount = Math.round(baseRollValue * (gstRate / 100));
  const totalRollValue = baseRollValue + gstAmount;

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: `${product.composition ? `${product.composition} ` : ''}${product.gsm ? `${product.gsm} GSM ` : ''}wholesale fabric roll from Mithila Enterprises, New Delhi. Minimum order quantity ${moqMeters} meters at ₹${unitPrice}/m with GST ${gstRate}% invoicing.`,
    image: variantImages,
    sku: defaultVariant.sku || product.id,
    mpn: defaultVariant.sku || product.id,
    brand: {
      '@type': 'Brand',
      name: 'Mithila Enterprises'
    },
    material: product.composition || product.categories?.name || 'Natural Textile',
    pattern: product.print || 'Woven Finish',
    offers: {
      '@type': 'Offer',
      url: `${siteUrl}/product/${product.slug}`,
      priceCurrency: 'INR',
      price: unitPrice,
      priceValidUntil: oneYearFromToday(),
      eligibleQuantity: {
        '@type': 'QuantitativeValue',
        minValue: moqMeters,
        unitCode: 'MTR',
      },
      availability: Number(defaultVariant.stock_quantity ?? 0) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'IN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/FreeReturn',
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0',
          currency: 'INR',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'IN',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 2,
            unitCode: 'd',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 3,
            maxValue: 6,
            unitCode: 'd',
          },
        },
      },
    }
  };

  const breadcrumbsLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Shop', item: `${siteUrl}/shop` },
      { '@type': 'ListItem', position: 3, name: product.categories?.name || 'Fabric', item: `${siteUrl}/category/${product.categories?.slug || 'fabrics'}` },
      { '@type': 'ListItem', position: 4, name: product.title, item: `${siteUrl}/product/${product.slug}` },
    ]
  };

  return (
    <main className="flex-grow bg-transparent pt-32 pb-24 relative overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbsLd) }} />
      <BackgroundPattern className="opacity-40" />
      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        {/* Breadcrumb */}
        <div className="font-sans text-xs mb-12 tracking-widest font-bold text-[var(--madder-red)]">
          HOME / SHOP / {(product.categories?.name || product.tags?.[0] || 'FABRIC').toUpperCase()} / {product.title.toUpperCase()}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Images */}
          <MotionDiv 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4 sticky top-32"
          >
            <div className="aspect-[3/4] bg-white/60 backdrop-blur-sm rounded-lg overflow-hidden relative shadow-sm border border-[var(--charcoal-ink)]/10">
               <ProductImage
                 src={defaultVariant.images?.[0]}
                 alt={product.title}
                 sizes="(max-width: 1024px) 100vw, 50vw"
                 priority
               />
            </div>
            {/* Thumbnail Gallery Placeholder */}
            {defaultVariant.images.length > 1 && (
              <div className="flex gap-4">
                {defaultVariant.images.slice(1).map((img: string, idx: number) => (
                   <div key={idx} className="w-24 h-32 bg-neutral-100 rounded-md overflow-hidden border border-zinc-100 cursor-pointer hover:opacity-80 transition-opacity">
                      <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                   </div>
                ))}
              </div>
            )}
          </MotionDiv>

          {/* Details */}
          <MotionDiv 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h1 className="font-serif italic text-4xl md:text-6xl font-bold text-[var(--charcoal-ink)] mb-4 leading-tight">
              {product.title}
            </h1>
            <p className="font-sans text-2xl text-[var(--charcoal-ink)] font-bold mb-8">
              ₹{defaultVariant.price} <span className="text-sm font-normal opacity-80">/ meter · Wholesale MOQ {defaultVariant.min_order_quantity}m</span>
            </p>

            <div className="space-y-8 text-[var(--charcoal-ink)] opacity-90 font-sans">
              <p className="leading-relaxed text-sm opacity-80 text-justify">
                {product.description || 'This premium textile yields a dense hand-feel and falls with an authoritative, heavy drape. The specific weave density physically blocks wind penetration, making it a highly functional fabric for domestic climates. The surface presents a distinct matte finish.'}
              </p>

              <div className="grid grid-cols-2 gap-y-8 gap-x-4 py-8 border-y border-[var(--charcoal-ink)]/10">
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Blend</p>
                  <p className="font-bold text-sm">100% {product.categories?.name || 'Organic Yarn'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Width</p>
                  <p className="font-bold text-sm">{product.width || '54 inches / 137 cm'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Count</p>
                  <p className="font-bold text-sm">{product.count || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Construction</p>
                  <p className="font-bold text-sm">{product.construction || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Weight / GSM</p>
                  <p className="font-bold text-sm">{product.gsm ? `${product.gsm} GSM` : '320 GSM (Heavyweight)'}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Stretch</p>
                  <p className="font-bold text-sm">{product.stretch || '0% Mechanical Stretch'}</p>
                </div>
                <div className="col-span-2 md:col-span-1">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Origin</p>
                  <p className="font-bold text-sm">{product.origin || 'Mithila Artisanal Cluster, India'}</p>
                </div>
                {product.print && (
                  <div className="col-span-2 md:col-span-1">
                    <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Print / Pattern</p>
                    <p className="font-bold text-sm">{product.print}</p>
                  </div>
                )}
                {subcategoryName && (
                  <div className="col-span-2 md:col-span-1">
                    <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-1">Subcategory</p>
                    <p className="font-bold text-sm">{subcategoryName}</p>
                  </div>
                )}
              </div>
              
              <div className="pt-2">
                 <p className="text-[10px] uppercase font-bold tracking-widest text-[var(--charcoal-ink)]/90 mb-3">Best Suited For</p>
                 <ul className="list-disc pl-4 space-y-2 text-sm font-bold opacity-90">
                   {(product.best_suited_for || ['Tailored overcoats and structural outerwear', 'Unlined summer blazers', 'Dense upholstery and domestic home goods']).map((item: string, idx: number) => (
                     <li key={idx}>{item}</li>
                   ))}
                 </ul>
              </div>

            </div>

            <div className="mt-8">
              <ProductBuyBox productId={product.id} title={product.title} variants={product.product_variants} unit={product.sell_unit} swatch={swatch} />
            </div>

            {/* Wholesale Roll Economics & B2B Specification Guide (unique B2B value) */}
            <section className="mt-10 p-6 bg-white/80 border border-[var(--charcoal-ink)]/15 rounded-lg space-y-4 font-sans text-[var(--charcoal-ink)]">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--charcoal-ink)]/10 pb-3">
                <h2 className="font-serif text-lg font-bold">Wholesale Roll Economics (MOQ {moqMeters}m)</h2>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--madder-red)]">
                  B2B Trade Rate
                </span>
              </div>
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <dt className="uppercase tracking-wider text-zinc-600 font-bold mb-0.5">Rate per Meter</dt>
                  <dd className="text-sm font-bold tabular-nums">₹{unitPrice.toLocaleString('en-IN')} / m</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-zinc-600 font-bold mb-0.5">{moqMeters}m Base Total</dt>
                  <dd className="text-sm font-bold tabular-nums">₹{baseRollValue.toLocaleString('en-IN')}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-zinc-600 font-bold mb-0.5">Est. GST ({gstRate}%)</dt>
                  <dd className="text-sm font-bold tabular-nums">₹{gstAmount.toLocaleString('en-IN')}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-zinc-600 font-bold mb-0.5">Landed Est. ({moqMeters}m)</dt>
                  <dd className="text-sm font-bold text-[var(--madder-red)] tabular-nums">₹{totalRollValue.toLocaleString('en-IN')}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-zinc-600 font-bold mb-0.5">HSN Code</dt>
                  <dd className="text-sm font-bold">{product.hsn_code || '5208 / 5407'}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-zinc-600 font-bold mb-0.5">Dispatch SLA</dt>
                  <dd className="text-sm font-bold">48 Hours (Delhi)</dd>
                </div>
              </dl>
              <p className="text-xs text-zinc-700 leading-relaxed pt-1">
                Supplied exclusively by Mithila Enterprises (Okhla Industrial Area, New Delhi — GSTIN 07AGUPM2548P1ZH) as production fresh and wholesale surplus fabric rolls.
                A {moqMeters}m wholesale cut typically yields 8–10 full-sleeve shirts, 6–8 structured kurtas or dresses, or 10–12 trouser lengths depending on pattern layout and {product.usable_width_cm ? `${product.usable_width_cm} cm usable width` : 'roll width'}.
                Every B2B order includes a GST-compliant tax invoice for full input tax credit (ITC). Uncut, unwashed, and unaltered rolls qualify for returns within 14 days of delivery.
                Need 100m+ bulk dye-lot pricing or custom GSM sampling? Request a trade quote on WhatsApp or via our wholesale sourcing desk.
              </p>
            </section>

            {/* Accordion Placeholders for Details */}
            <div className="mt-12">
              <details className="group border-b border-[var(--charcoal-ink)]/10 py-5 cursor-pointer">
                <summary className="font-sans text-sm font-bold uppercase tracking-wider flex justify-between items-center text-[var(--charcoal-ink)] outline-none">
                  Care Instructions
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="pt-4 font-sans text-xs opacity-70 leading-relaxed text-justify">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Wash gently by hand in cold water using a mild, pH-neutral detergent.</li>
                    <li>Do not wring or twist the wet fabric.</li>
                    <li>Dry flat in the shade to preserve the integrity of the natural dyes.</li>
                    <li>Iron on the reverse side while slightly damp for a crisp finish.</li>
                  </ul>
                </div>
              </details>
              <details className="group border-b border-[var(--charcoal-ink)]/10 py-5 cursor-pointer">
                <summary className="font-sans text-sm font-bold uppercase tracking-wider flex justify-between items-center text-[var(--charcoal-ink)] outline-none">
                  Shipping & Returns
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="pt-4 font-sans text-xs opacity-70 leading-relaxed text-justify">
                  Dispatch within 48 hours. Returns accepted within 14 days of delivery if the fabric roll/piece is uncut, unwashed, and unaltered. Custom dye runs and final-sale wholesale surplus lots may carry separate inspection terms.
                </div>
              </details>
            </div>
          </MotionDiv>
        </div>
      </div>
    </main>
  );
}
