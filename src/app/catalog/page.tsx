import type { Metadata } from 'next';
import Catalog from '@/components/Catalog/Catalog';

export const metadata: Metadata = {
  title: 'Catalog',
  description: 'Browse rental cars and find the right car for your journey.',
};

export default function CatalogPage() {
  return <Catalog />;
}
