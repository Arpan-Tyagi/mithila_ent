import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'Contact Wholesale Desk | Okhla, New Delhi',
  description:
    'Contact Mithila Enterprises for bulk fabric roll quotes, GSM swatches, and dye-lot availability. TA-106, Okhla Estate Marg, New Delhi 110019. Call +91-9818555220.',
  alternates: {
    canonical: `${getSiteUrl()}/contact`,
  },
  openGraph: {
    title: 'Contact Mithila Enterprises Wholesale Desk | New Delhi',
    description:
      'Request bulk fabric roll quotes, GSM swatches, and dye-lot stock availability from our Okhla, New Delhi warehouse.',
    url: `${getSiteUrl()}/contact`,
    images: [{ url: `${getSiteUrl()}/images/logo.png`, width: 800, height: 600, alt: 'Contact Mithila Enterprises' }],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
