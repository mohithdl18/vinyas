import PortfolioPage from '@/components/PortfolioPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Portfolio | Vinyas Elegance, Makeup by Vinu Gokul in Bangalore',
  description: 'Bridal, editorial and everyday makeup by Vinu Gokul in Sanjaynagar, Bangalore. Browse the full portfolio.',
  path: '/portfolio',
});

export default function Page() {
  return <PortfolioPage />;
}
