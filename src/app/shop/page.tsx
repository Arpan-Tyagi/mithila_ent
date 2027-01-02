import { createPublicClient } from '@/lib/supabase/public';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import BackgroundPattern from '@/components/vectors/BackgroundPattern';
import { MotionDiv, MotionLink } from '@/components/Motion';
import ProductImage from '@/components/ProductImage';
import MobileFilterSheet from '@/components/MobileFilterSheet';
import SortDropdown from '@/components/SortDropdown';
import { getSiteContentMap } from '@/lib/content';
import { getSiteUrl } from '@/lib/site-url';
import { getMithilaPrice, getMithilaMoq, resolveProductImage } from '@/lib/wholesale-pricing';

export const revalidate = 3600; // ISR cache for 1 hour

export const metadata: Metadata = {
  title: 'Wholesale Fabric Catalog (MOQ 20m)',
  description:
    'Browse 18+ production fresh and wholesale surplus fabric rolls at ₹85–₹129/m (MOQ 20m). Twill, canvas, flannel, cambric, linen & viscose. GST 5% Delhi dispatch.',
  alternates: {
    canonical: `${getSiteUrl()}/shop`,
  },
  openGraph: {
    title: 'Wholesale Fabric Catalog (MOQ 20m) | Mithila Enterprises',
    description:
      'Production fresh & wholesale surplus fabric rolls at ₹85–₹129/m (MOQ 20m). Twill, canvas, flannel, cambric, linen & viscose with GST 5% invoicing.',
    url: `${getSiteUrl()}/shop`,
    images: [{ url: `${getSiteUrl()}/images/logo.png`, width: 800, height: 600, alt: 'Mithila Enterprises Wholesale Fabric Catalog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wholesale Fabric Catalog (MOQ 20m) | Mithila Enterprises',
    description: 'Production fresh & wholesale surplus fabric rolls (MOQ 20m). GST 5% invoicing from New Delhi.',
    images: [`${getSiteUrl()}/images/logo.png`],
  },
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string, style?: string, color?: string, gsm?: string, construction?: string, count?: string, price?: string, sort?: string, collection?: string }> }) {
  const contentMap = await getSiteContentMap();
  const header = contentMap['shop_header'] || { title: '', body: '' };
  
  const params = await searchParams;
  const category = params.category?.toLowerCase();
  const collection = params.collection;
  const style = params.style?.toLowerCase();
  const color = params.color;
  const gsmFilter = params.gsm;
  const construction = params.construction;
  const count = params.count;
  const priceFilter = params.price;
  const sort = params.sort;
  
  const supabase = createPublicClient();
  let query = supabase
    .from('product_variants')
    .select('*, products!inner(title, slug, weave, count, construction, gsm, is_featured, tags, status, categories!products_category_id_fkey!inner(name, slug))')
    .eq('products.status', 'active');
    
  if (category) {
    // fallback if no relation works, but products!inner(categories!inner()) allows this:
    query = query.eq('products.categories.slug', category);
  }
  if (collection) {
    const { data: pcData } = await supabase.from('collections')
      .select('id, product_collections(product_id)')
      .eq('slug', collection)
      .single();
      
    const productIds = pcData?.product_collections?.map((pc: any) => pc.product_id) || [];
    if (productIds.length > 0) {
      query = query.in('product_id', productIds);
    } else {
      query = query.in('product_id', ['00000000-0000-0000-0000-000000000000']);
    }
  }
  if (style) {
    query = query.contains('products.tags', [style]);
  }
  if (color) {
    query = query.eq('color', color);
  }
  if (construction) {
    query = query.eq('products.construction', construction);
  }
  if (count) {
    query = query.eq('products.count', count);
  }
  
  if (gsmFilter === 'light') {
    query = query.lt('products.gsm', 150);
  } else if (gsmFilter === 'medium') {
    query = query.gte('products.gsm', 150).lte('products.gsm', 250);
  } else if (gsmFilter === 'heavy') {
    query = query.gt('products.gsm', 250);
  }

  if (priceFilter === 'budget') {
    query = query.lt('wholesale_price', 100);
  } else if (priceFilter === 'standard') {
    query = query.gte('wholesale_price', 100).lte('wholesale_price', 120);
  } else if (priceFilter === 'premium') {
    query = query.gt('wholesale_price', 120);
  }

  if (sort === 'price_asc') {
    query = query.order('wholesale_price', { ascending: true });
  } else if (sort === 'price_desc') {
    query = query.order('wholesale_price', { ascending: false });
  } else {
    // Default sorting - we can't easily order by foreign table column in PostgREST unless we do some tricks. 
    // We'll leave it default and sort featured in memory or rely on default ID sort.
  }

  const { data: dbVariants, error } = await query;
    
  if (error) {
    console.warn("Supabase fetch failed (expected if no DB configured), falling back to mock data.");
  }

  const variants = (dbVariants && dbVariants.length > 0) ? dbVariants : [];

  if (!sort) {
    variants.sort((a: any, b: any) => (b.products?.is_featured ? 1 : 0) - (a.products?.is_featured ? 1 : 0));
  }

  // Filter options derived from live inventory
  const allColors = Array.from(new Set(variants.map((v: any) => v.color).filter(Boolean))) as string[];
  const allConstructions = Array.from(new Set(variants.map((v: any) => v.products?.construction).filter(Boolean))) as string[];
  const allCounts = Array.from(new Set(variants.map((v: any) => v.products?.count).filter(Boolean))) as string[];

  const categoryDescriptions: Record<string, string> = {
    linen: "Pure linen holds tension and breathes. The long flax fibers provide high tensile strength and distinct surface slubs. This textile naturally resists heat retention and molds to the wearer over time.",
    cotton: "Woven cotton relies on a medium-weight structure for daily utility. The porous nature of the fiber allows consistent airflow while maintaining a crisp press. It provides a reliable foundation for both structured and relaxed garments.",
    viscose: "Viscose offers a specific fluid weight that drapes close to the body. The semi-synthetic fiber structure yields a cold, smooth hand-feel. It absorbs moisture quickly and resists static buildup.",
    flannel: "Brushed flannel relies on surface abrasion to create heat-trapping nap. This mechanical process raises the fibers to form an insulating thermal layer. The resulting textile is thick, soft, and highly efficient at blocking cold air.",
    corduroy: "Corduroy utilizes raised parallel ridges known as wales. These woven cords add substantial weight and structural rigidity to the cloth. The valleys between the ridges trap warm air to maintain consistent body temperatures.",
    twill: "The diagonal weave of twill forces yarns to pack tightly together. This density creates an incredibly strong surface that resists tearing and abrasion. The heavy construction naturally blocks wind and provides an authoritative drape.",
    suede: "Micro-fiber suede replicates the matte texture of leather through densely packed synthetic fibers. The surface is brushed to create a soft, non-reflective pile. This weight provides structural warmth and high resistance to wear.",
    velvet: "Velvet construction relies on an upright yarn pile that absorbs light. The dense surface traps insulating air layers against the skin. The fabric weight pulls garments straight down to create a heavy, luxurious fall.",
    wool: "Virgin wool fibers contain natural crimps that physically hold warm air. The keratin structure repels external moisture while retaining internal heat. It provides the highest warmth-to-weight ratio for severe cold weather.",
    fleece: "Thermal fleece utilizes a synthetic loft to mimic wool insulation. The brushed surface creates thousands of air pockets that hold body heat. It provides immediate tactile warmth while remaining highly breathable and quick-drying.",
    tweed: "Tweed combines heavily spun wool yarns into a rough, protective matrix. The tight, irregular weave physically repels moisture and biting winds. This heavyweight textile holds rigid shape and provides long-lasting environmental defense.",
    plain: "Solid color textiles dyed precisely for deep saturation and consistent color matching. The monochromatic finish highlights the structural weave of the chosen yardage.",
    printed: "Patterned yardage utilizing specialized dye-sublimation for sharp, wash-resistant graphics. The structural integrity and hand-feel of the base textile remain completely unaltered."
  };

  const currentDesc = category ? categoryDescriptions[category] || "Browse our complete catalog of premium woven yardage and seasonal textiles." : "Browse our complete catalog of premium woven yardage and seasonal textiles.";

  const { data: dbCategories } = await supabase.from('categories').select('*').order('name');
  const parentCategories = dbCategories?.filter(c => !c.parent_id) || [];
  const subCategories = dbCategories?.filter(c => c.parent_id) || [];

  const categoriesList = [
    { name: 'All Fabrics', slug: '' },
    ...(dbCategories || []).map(c => ({ name: c.name, slug: c.slug }))
  ];

  const { data: dbCollections } = await supabase.from('collections').select('title, slug').eq('is_active', true).order('title');
  const collectionsList = dbCollections || [];

  const getFilterUrl = (key: string, value: string | null) => {
    const q = new URLSearchParams();
    if (category) q.set('category', category);
    if (collection) q.set('collection', collection);
    if (style) q.set('style', style);
    if (color) q.set('color', color);
    if (gsmFilter) q.set('gsm', gsmFilter);
    if (construction) q.set('construction', construction);
    if (count) q.set('count', count);
    if (priceFilter) q.set('price', priceFilter);
    if (sort) q.set('sort', sort);

    if (value === null || value === '') {
      q.delete(key);
    } else {
      q.set(key, value);
    }
    return `/shop?${q.toString()}`;
  };

  return (
    <main className="flex-grow bg-transparent pt-24 md:pt-32 pb-24 relative overflow-x-hidden w-full">
      <BackgroundPattern className="opacity-40" />
      <div className="container mx-auto px-4 md:px-8 max-w-screen-2xl relative z-10">
        
        {/* Page Header */}
        <MotionDiv 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-12 space-y-4 max-w-4xl"
        >
          <span className="text-xs uppercase font-bold tracking-widest text-[var(--madder-red)]">Premium Collections</span>
          <h1 className="font-serif italic text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[var(--charcoal-ink)] tracking-tight">
            {header.title || (category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Registry` : 'Fabric Registry')}
          </h1>
          <p className="font-sans text-sm md:text-base opacity-80 max-w-3xl leading-relaxed text-justify">
            {header.body || currentDesc}
          </p>
        </MotionDiv>
        
        {/* Mobile Filter Sheet Component */}
        <MobileFilterSheet 
          currentCategory={category} 
          currentStyle={style} 
          currentColor={color}
          currentGsm={gsmFilter}
          currentConstruction={construction}
          currentCount={count}
          currentPrice={priceFilter}
          categoriesList={categoriesList} 
          allColors={allColors}
          allConstructions={allConstructions}
          allCounts={allCounts}
        />

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative w-full items-start">
          
          {/* Desktop Left Sidebar (w-1/4) - Hidden on mobile/tablet */}
          <div className="hidden lg:block w-1/4 sticky top-32 max-h-[calc(100vh-128px)] overflow-y-auto pr-6 custom-scrollbar pb-12 space-y-10">
            
            {/* Fabric Style */}
            <div>
              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--charcoal-ink)] mb-4 border-b border-[var(--charcoal-ink)]/10 pb-2">Fabric Print</h3>
              <div className="flex flex-col gap-2 font-sans text-sm">
                <Link href={getFilterUrl('style', null)} className={`px-4 py-2.5 rounded transition-colors font-bold ${!style ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>All Styles</Link>
                <Link href={getFilterUrl('style', 'plain')} className={`px-4 py-2.5 rounded transition-colors font-bold ${style === 'plain' ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>Plain Weave</Link>
                <Link href={getFilterUrl('style', 'printed')} className={`px-4 py-2.5 rounded transition-colors font-bold ${style === 'printed' ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>Printed & Patterned</Link>
              </div>
            </div>

            {/* Weave Category */}
            <div>
              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--charcoal-ink)] mb-4 border-b border-[var(--charcoal-ink)]/10 pb-2">Category</h3>
              <div className="flex flex-col gap-1 font-sans text-sm">
                <Link 
                  href={getFilterUrl('category', null)} 
                  className={`px-4 py-3 rounded-lg font-bold transition-colors border ${
                    !category
                    ? 'bg-[var(--indigo-dye)] text-white border-[var(--indigo-dye)] shadow-sm' 
                    : 'border-transparent hover:border-[var(--charcoal-ink)]/10 hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'
                  }`}
                >
                  All Fabrics
                </Link>
                {parentCategories.map(cat => {
                  const isActive = (category === cat.slug);
                  return (
                    <Link 
                      key={cat.slug}
                      href={getFilterUrl('category', cat.slug)} 
                      className={`px-4 py-3 rounded-lg font-bold transition-colors border ${
                        isActive 
                        ? 'bg-[var(--indigo-dye)] text-white border-[var(--indigo-dye)] shadow-sm' 
                        : 'border-transparent hover:border-[var(--charcoal-ink)]/10 hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'
                      }`}
                    >
                      {cat.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Curated Collections */}
            {collectionsList.length > 0 && (
              <div>
                <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--charcoal-ink)] mb-4 border-b border-[var(--charcoal-ink)]/10 pb-2">Collections</h3>
                <div className="flex flex-col gap-1 font-sans text-sm">
                  <Link 
                    href={getFilterUrl('collection', null)} 
                    className={`px-4 py-2 rounded transition-colors font-bold ${!collection ? 'text-[var(--madder-red)]' : 'text-[var(--charcoal-ink)] hover:bg-[var(--charcoal-ink)]/5'}`}
                  >
                    All Items
                  </Link>
                  {collectionsList.map(coll => (
                    <Link 
                      key={coll.slug}
                      href={getFilterUrl('collection', coll.slug)} 
                      className={`px-4 py-2 rounded transition-colors font-bold ${collection === coll.slug ? 'text-[var(--madder-red)]' : 'text-[var(--charcoal-ink)] hover:bg-[var(--charcoal-ink)]/5'}`}
                    >
                      {coll.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Weight (GSM) */}
            <div>
              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--charcoal-ink)] mb-4 border-b border-[var(--charcoal-ink)]/10 pb-2">Weight (GSM)</h3>
              <div className="flex flex-col gap-2 font-sans text-sm">
                <Link href={getFilterUrl('gsm', null)} className={`px-4 py-2.5 rounded transition-colors font-bold ${!gsmFilter ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>All Weights</Link>
                <Link href={getFilterUrl('gsm', 'light')} className={`px-4 py-2.5 rounded transition-colors font-bold ${gsmFilter === 'light' ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>Lightweight (&lt;150)</Link>
                <Link href={getFilterUrl('gsm', 'medium')} className={`px-4 py-2.5 rounded transition-colors font-bold ${gsmFilter === 'medium' ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>Medium (150-250)</Link>
                <Link href={getFilterUrl('gsm', 'heavy')} className={`px-4 py-2.5 rounded transition-colors font-bold ${gsmFilter === 'heavy' ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>Heavyweight (&gt;250)</Link>
              </div>
            </div>

            {/* Price */}
            <div>
              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--charcoal-ink)] mb-4 border-b border-[var(--charcoal-ink)]/10 pb-2">Wholesale Rate (/m)</h3>
              <div className="flex flex-col gap-2 font-sans text-sm">
                <Link href={getFilterUrl('price', null)} className={`px-4 py-2.5 rounded transition-colors font-bold ${!priceFilter ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>All Rates</Link>
                <Link href={getFilterUrl('price', 'budget')} className={`px-4 py-2.5 rounded transition-colors font-bold ${priceFilter === 'budget' ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>Under ₹100 / m</Link>
                <Link href={getFilterUrl('price', 'standard')} className={`px-4 py-2.5 rounded transition-colors font-bold ${priceFilter === 'standard' ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>₹100 – ₹120 / m</Link>
                <Link href={getFilterUrl('price', 'premium')} className={`px-4 py-2.5 rounded transition-colors font-bold ${priceFilter === 'premium' ? 'bg-[var(--charcoal-ink)] text-white' : 'hover:bg-[var(--charcoal-ink)]/5 text-[var(--charcoal-ink)]'}`}>Over ₹120 / m</Link>
              </div>
            </div>

            {/* Colors */}
            <div>
              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--charcoal-ink)] mb-4 border-b border-[var(--charcoal-ink)]/10 pb-2">Color</h3>
              <div className="flex flex-col gap-1 font-sans text-sm">
                <Link href={getFilterUrl('color', null)} className={`px-4 py-2 rounded transition-colors font-bold ${!color ? 'text-[var(--madder-red)]' : 'text-[var(--charcoal-ink)] hover:bg-[var(--charcoal-ink)]/5'}`}>All Colors</Link>
                {allColors.map(c => (
                  <Link key={c} href={getFilterUrl('color', c)} className={`px-4 py-2 rounded transition-colors font-bold ${color === c ? 'text-[var(--madder-red)]' : 'text-[var(--charcoal-ink)] hover:bg-[var(--charcoal-ink)]/5'}`}>{c}</Link>
                ))}
              </div>
            </div>

            {/* Construction */}
            <div>
              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--charcoal-ink)] mb-4 border-b border-[var(--charcoal-ink)]/10 pb-2">Construction</h3>
              <div className="flex flex-col gap-1 font-sans text-sm">
                <Link href={getFilterUrl('construction', null)} className={`px-4 py-2 rounded transition-colors font-bold ${!construction ? 'text-[var(--madder-red)]' : 'text-[var(--charcoal-ink)] hover:bg-[var(--charcoal-ink)]/5'}`}>All Constructions</Link>
                {allConstructions.map(c => (
                  <Link key={c} href={getFilterUrl('construction', c)} className={`px-4 py-2 rounded transition-colors font-bold ${construction === c ? 'text-[var(--madder-red)]' : 'text-[var(--charcoal-ink)] hover:bg-[var(--charcoal-ink)]/5'}`}>{c}</Link>
                ))}
              </div>
            </div>

            {/* Count */}
            <div>
              <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-[var(--charcoal-ink)] mb-4 border-b border-[var(--charcoal-ink)]/10 pb-2">Thread Count</h3>
              <div className="flex flex-col gap-1 font-sans text-sm">
                <Link href={getFilterUrl('count', null)} className={`px-4 py-2 rounded transition-colors font-bold ${!count ? 'text-[var(--madder-red)]' : 'text-[var(--charcoal-ink)] hover:bg-[var(--charcoal-ink)]/5'}`}>All Counts</Link>
                {allCounts.map(c => (
                  <Link key={c} href={getFilterUrl('count', c)} className={`px-4 py-2 rounded transition-colors font-bold ${count === c ? 'text-[var(--madder-red)]' : 'text-[var(--charcoal-ink)] hover:bg-[var(--charcoal-ink)]/5'}`}>{c}</Link>
                ))}
              </div>
            </div>

          </div>

          {/* Product Grid Area (w-full or w-3/4 on desktop) */}
          <div className="w-full lg:w-3/4 flex flex-col gap-6">
            {/* Header / Sort Row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[var(--charcoal-ink)]/5 p-4 rounded-lg border border-[var(--charcoal-ink)]/10">
              <span className="font-sans text-sm font-bold text-[var(--charcoal-ink)] uppercase tracking-wider">
                {variants.length} {variants.length === 1 ? 'Fabric' : 'Fabrics'} Found
              </span>
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-bold text-[var(--charcoal-ink)]/90 uppercase tracking-widest">Sort By</span>
                <SortDropdown currentSort={sort || 'featured'} />
              </div>
            </div>

            {/* LIVE WHOLESALE PRODUCT GRID */}
            {variants.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {variants.map((variant: any) => {
                  const wholesalePrice = getMithilaPrice(variant);
                  const moq = getMithilaMoq(variant);
                  const imgSrc = resolveProductImage(variant.images?.[0]);
                  return (
                    <Link
                      key={variant.id}
                      href={`/product/${variant.products?.slug}`}
                      className="group flex flex-col bg-white border-2 border-[var(--charcoal-ink)] shadow-[4px_4px_0_var(--charcoal-ink)] hover:shadow-[6px_6px_0_var(--madder-red)] hover:border-[var(--madder-red)] transition-all duration-300 rounded-sm overflow-hidden"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100">
                        <ProductImage
                          src={imgSrc}
                          alt={variant.products?.title || 'Wholesale fabric'}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 inline-block px-2.5 py-1 bg-[var(--charcoal-ink)] text-[var(--unbleached-cotton)] text-[10px] font-bold uppercase tracking-wider rounded-sm whitespace-nowrap">
                          MOQ {moq}m
                        </span>
                        {variant.products?.gsm ? (
                          <span className="absolute top-3 right-3 inline-block px-2 py-1 bg-white/95 text-[var(--charcoal-ink)] text-[10px] font-bold uppercase tracking-wider rounded-sm border border-[var(--charcoal-ink)]/15 whitespace-nowrap">
                            {variant.products.gsm} GSM
                          </span>
                        ) : null}
                      </div>
                      <div className="flex flex-col flex-grow p-4 space-y-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-600 line-clamp-1">
                          {variant.products?.weave || variant.products?.categories?.name || 'Wholesale Roll'}
                        </span>
                        <h3 className="font-serif font-bold text-base leading-snug text-[var(--charcoal-ink)] group-hover:text-[var(--madder-red)] transition-colors line-clamp-2">
                          {variant.products?.title}
                        </h3>
                        <p className="font-sans text-xs text-zinc-600 line-clamp-1">{variant.color}</p>
                        <div className="pt-2 mt-auto border-t border-[var(--charcoal-ink)]/10 flex items-baseline justify-between">
                          <span className="font-sans font-bold text-lg text-[var(--charcoal-ink)]">
                            ₹{wholesalePrice}
                            <span className="text-xs font-normal text-zinc-600"> / m</span>
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--madder-red)]">
                            Wholesale &rarr;
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="w-full relative sonic-bento-card bg-[var(--unbleached-cotton)] overflow-hidden min-h-[420px] flex items-center justify-center p-8 md:p-16">
                <div className="absolute inset-0 pointer-events-none opacity-20">
                  <BackgroundPattern />
                </div>
                <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
                  <h3 className="font-serif italic font-bold text-3xl md:text-4xl text-[var(--charcoal-ink)]">
                    No matching wholesale fabrics found.
                  </h3>
                  <p className="font-sans text-sm text-zinc-700">
                    Clear your filters to browse our active production fresh rolls and wholesale surplus stock lots (MOQ 20m).
                  </p>
                  <Link href="/shop" className="inline-block sonic-btn-primary px-8 py-3.5 text-xs tracking-[0.2em]">
                    View All Fabrics
                  </Link>
                </div>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </main>
  );
}

