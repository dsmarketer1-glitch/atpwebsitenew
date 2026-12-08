import HomePageClient from '@/components/HomePageClient';
import JsonLd from '@/components/JsonLd';
import { faqJsonLd } from '@/lib/structured-data';
import { generalFaqs } from '@/data/faqs';

export const metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(generalFaqs)} />
      <HomePageClient />
    </>
  );
}
