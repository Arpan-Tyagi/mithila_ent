import type { Metadata } from 'next';
import AboutClient from './AboutClient';
import { getSiteContentMap } from '@/lib/content';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'About Our Delhi Textile House (Est. 1984)',
  description:
    'Mithila Enterprises supplies production fresh and wholesale surplus fabric rolls from Okhla, New Delhi. MOQ 20m, GST 5% invoicing, and 48h pan-India dispatch.',
  alternates: {
    canonical: `${getSiteUrl()}/about`,
  },
  openGraph: {
    title: 'About Mithila Enterprises | Delhi Wholesale Textile House',
    description:
      'Production fresh & wholesale surplus fabric rolls from Okhla, New Delhi. Serving apparel brands and manufacturers since 1984.',
    url: `${getSiteUrl()}/about`,
    images: [{ url: `${getSiteUrl()}/images/logo.png`, width: 800, height: 600, alt: 'About Mithila Enterprises' }],
  },
};

export default async function AboutPage() {
  const content = await getSiteContentMap();
  const intro = content['about_intro'] || { title: '', body: '' };
  const mission = content['about_mission'] || { title: '', body: '' };
  const heritage = content['about_heritage'] || { title: '', body: '' };
  return (
    <AboutClient
      intro={{ title: intro.title, body: intro.body }}
      mission={{ title: mission.title, body: mission.body }}
      heritage={{ title: heritage.title, body: heritage.body }}
    />
  );
}
