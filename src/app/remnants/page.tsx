import Link from 'next/link';
import type { Metadata } from 'next';
import ProductImage from '@/components/ProductImage';
import { listRemnants } from '@/lib/dal/remnants';
import { formatQuantity, lineTotal } from '@/lib/meterage';
import { getSiteUrl } from '@/lib/site-url';

export const revalidate = 600;

export const metadata: Metadata = {
  title: 'Surplus & End-of-Roll Fabric Lots',
  description: 'Verified export surplus and end-of-roll fabric stock lots at wholesale prices from New Delhi. Ready to dispatch within 48 hours with GST 5% invoicing.',
  alternates: { canonical: `${getSiteUrl()}/remnants` },
  openGraph: {
    title: 'Surplus & End-of-Roll Fabric Lots | Mithila Enterprises',
    description: 'Verified export surplus and end-of-roll fabric lots at wholesale prices from Okhla, New Delhi. GST 5% invoicing, 48h dispatch.',
    url: `${getSiteUrl()}/remnants`,
    images: [{ url: `${getSiteUrl()}/images/logo.png`, width: 800, height: 600, alt: 'Mithila Enterprises Surplus Fabric Lots' }],
  },
};

export default async function RemnantsPage() {
  const remnants = await listRemnants();

  return (
    <main id="main-content" className="max-w-6xl mx-auto px-4 py-10 md:py-16">
      <header className="mb-10 border-b-2 border-[var(--charcoal-ink)]/20 pb-6">
        <h1 className="font-serif text-4xl font-bold text-[var(--charcoal-ink)]">Remnants</h1>
        <p className="mt-3 max-w-2xl text-[var(--charcoal-ink)]/80">
          The last length on a roll, sold as one continuous piece. Order the exact length shown and we cut it from that piece.
          Quantities change as orders come in.
        </p>
      </header>

      {remnants.length === 0 ? (
        <div className="space-y-6 border-2 border-[var(--charcoal-ink)]/15 bg-white p-8">
          <p className="font-serif text-xl font-bold text-[var(--charcoal-ink)]">
            No single-piece end-of-roll remnants are listed right now.
          </p>
          <p className="text-sm text-[var(--charcoal-ink)]/80 max-w-2xl leading-relaxed">
            Our surplus inventory rotates after each warehouse stocktake in Okhla, New Delhi (TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda).
            While end-of-roll pieces are sold as single continuous cuts, our main catalog remains stocked with production fresh and wholesale surplus fabric rolls starting at MOQ 20 meters with GST 5% invoicing and 48-hour dispatch.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs text-zinc-700">
            <div className="border border-[var(--charcoal-ink)]/10 p-4 bg-[var(--unbleached-cotton)]/40">
              <p className="font-bold uppercase tracking-wider text-[var(--charcoal-ink)] mb-1">Continuous Inspection</p>
              <p>Every surplus lot is checked for usable width, shade continuity, and visible weaving defects before listing.</p>
            </div>
            <div className="border border-[var(--charcoal-ink)]/10 p-4 bg-[var(--unbleached-cotton)]/40">
              <p className="font-bold uppercase tracking-wider text-[var(--charcoal-ink)] mb-1">GST 5% Invoicing</p>
              <p>Full ITC-eligible B2B invoices issued under GSTIN 07AGUPM2548P1ZH for apparel brands, exporters, and tailors.</p>
            </div>
            <div className="border border-[var(--charcoal-ink)]/10 p-4 bg-[var(--unbleached-cotton)]/40">
              <p className="font-bold uppercase tracking-wider text-[var(--charcoal-ink)] mb-1">14-Day Return Policy</p>
              <p>Uncut, unwashed, and unaltered rolls may be returned within 14 days of delivery per our published terms.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/shop" className="inline-block bg-[var(--charcoal-ink)] text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[var(--madder-red)] transition-colors">
              Browse Full Wholesale Catalog →
            </Link>
            <Link href="/wholesale" className="inline-block border-2 border-[var(--charcoal-ink)] text-[var(--charcoal-ink)] px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[var(--charcoal-ink)] hover:text-white transition-colors">
              Request Surplus Lot List
            </Link>
          </div>
        </div>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {remnants.map((r) => (
            <li key={r.key} className="border-2 border-[var(--charcoal-ink)] bg-white">
              <Link href={`/product/${r.slug}`} className="block group focus-visible:outline-2 focus-visible:outline-offset-2">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ProductImage src={r.image} alt={`${r.title}, ${r.color}`} sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
                <div className="p-4">
                  <h2 className="font-serif text-lg font-bold text-[var(--charcoal-ink)] group-hover:underline underline-offset-4">{r.title}</h2>
                  <p className="text-sm text-[var(--charcoal-ink)]/75">{r.color}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-2 text-sm tabular-nums">
                    <div>
                      <dt className="text-[10px] uppercase tracking-widest text-[var(--charcoal-ink)]/70">Piece</dt>
                      <dd className="font-bold">{formatQuantity(r.lengthM, 'MTR')}</dd>
                    </div>
                    <div className="text-right">
                      <dt className="text-[10px] uppercase tracking-widest text-[var(--charcoal-ink)]/70">Whole piece</dt>
                      <dd className="font-bold">₹{lineTotal(r.pricePerM, r.lengthM).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</dd>
                    </div>
                  </dl>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
