import { notFound } from 'next/navigation';
import ServicePage from '@/components/ServicePage';
import { servicePages, serviceSlugs } from '@/data/content';

// Only the three service pages exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) return {};
  return {
    title: page.pageTitle,
    description: page.intro,
    openGraph: { title: page.pageTitle, description: page.intro },
    twitter: { title: page.pageTitle, description: page.intro },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!servicePages[slug]) notFound();
  return <ServicePage slug={slug} />;
}
