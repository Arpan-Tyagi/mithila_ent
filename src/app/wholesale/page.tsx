import type { Metadata } from 'next';
import WholesaleClient from './WholesaleClient';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'Wholesale Fabric Accounts (MOQ 20m)',
  description:
    'Apply for a B2B wholesale fabric account in New Delhi. Mill-direct pricing on fresh continuous rolls & export surplus lots. GST 5% invoicing, 48h dispatch.',
  alternates: {
    canonical: `${getSiteUrl()}/wholesale`,
  },
  openGraph: {
    title: 'Wholesale Fabric Accounts (MOQ 20m) | Mithila Enterprises',
    description:
      'B2B wholesale fabric sourcing in New Delhi. Fresh rolls & surplus lots on linen, cotton, twill, wool & corduroy. MOQ 20m with GST 5% invoicing.',
    url: `${getSiteUrl()}/wholesale`,
    images: [{ url: `${getSiteUrl()}/images/logo.png`, width: 800, height: 600, alt: 'Mithila Enterprises Wholesale Sourcing' }],
  },
};

export default function WholesalePage() {
  return <WholesaleClient />;
}
