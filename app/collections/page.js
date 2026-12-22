import Link from 'next/link';
import { CATEGORIES, PRODUCTS } from '@/lib/products';
import { Footer } from '@/components/Chrome';
export const metadata = { title: 'Collections' };
export default function Page() {
  return <><main className="page"><h1 className="display">Collections</h1><ul className="index">{CATEGORIES.map(c => <li key={c}><Link href={`/shop?category=${c}`}><span>{c}</span><small>{PRODUCTS.filter(p => p.categories.includes(c)).length} pieces</small></Link></li>)}</ul></main><Footer /></>;
}
