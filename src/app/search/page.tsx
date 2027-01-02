import type { Metadata } from 'next';
import { createPublicClient } from '@/lib/supabase/public';
import ProductCard from '@/components/ProductCard';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'Search Wholesale Fabrics',
  description: 'Search production fresh and wholesale surplus fabric rolls by weave, fiber, or print. MOQ 20m, GST 5% invoicing from New Delhi.',
  alternates: { canonical: `${getSiteUrl()}/search` },
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams;
  const query = params.q || '';
  const supabase = createPublicClient();

  const { data: dbProducts } = await supabase
    .from('products')
    .select('*, product_variants(price, wholesale_price, wholesale_moq, images)')
    .ilike('title', `%${query}%`)
    .eq('status', 'active');

  const products = dbProducts || [];

  return (
    <main className="flex-grow max-w-7xl mx-auto px-4 py-32 w-full min-h-screen">
      <h1 className="font-serif text-3xl font-bold text-[var(--charcoal-ink)] mb-2">Search Results</h1>
      <p className="font-sans text-sm opacity-70 mb-8">Showing results for: <span className="font-bold">&quot;{query}&quot;</span></p>

      {products && products.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 border-2 border-dashed border-[var(--charcoal-ink)]/20 rounded-xl opacity-50 max-w-xl mx-auto">
          <p className="font-serif italic text-2xl font-bold mb-2">Coming Soon!</p>
          <p className="font-sans text-sm">We couldn&apos;t find anything matching your search. Try different keywords.</p>
        </div>
      )}
    </main>
  );
}
