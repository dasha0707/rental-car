import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Catalog', description: 'Browse rental cars.' };

export default function CatalogPage() {
  return <main className="container"><h1>Catalog</h1></main>;
}
