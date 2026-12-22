import { notFound } from 'next/navigation';
import { PRODUCTS, bySlug } from '@/lib/products';
import Product from '@/components/Product';
import { Footer } from '@/components/Chrome';
export const generateStaticParams = () => PRODUCTS.map(p => ({ slug: p.slug }));
export async function generateMetadata({ params }) {
  const p = bySlug((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}
export default async function Page({ params }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const related = PRODUCTS.filter(x => x.slug !== p.slug).sort((a, b) => (b.categories[0] === p.categories[0]) - (a.categories[0] === p.categories[0])).slice(0, 4);
  return <><Product key={p.slug} product={p} related={related} /><Footer /></>;
}
