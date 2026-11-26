import PortfolioPage from '@/components/PortfolioPage';

const title = 'Portfolio | Vinyas Elegance — Makeup by Vinu Gokul, Bangalore';
const description = 'Bridal, editorial and everyday makeup by Vinu Gokul in Sanjaynagar, Bangalore. Browse the full portfolio.';

export const metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { title, description },
};

export default function Page() {
  return <PortfolioPage />;
}
