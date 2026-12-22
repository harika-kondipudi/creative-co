'use client';
import Link from 'next/link';
import { useState } from 'react';
import { inr } from '@/lib/products';
import Spin from './Spin';
import Buy from './Buy';
import Card from './Card';

export default function Product({ product: p, related }) {
  const [color, setColor] = useState(p.colors[0]);
  return <main className="product">
    <div className="gallery"><Spin key={color} product={p} color={color} /></div>
    <div className="info">
      <p className="muted"><Link href={`/shop?category=${p.categories[0]}`}>{p.categories.join(', ')}</Link></p>
      <h1 className="display">{p.name}</h1>
      <p className="price">{inr(p.price)}</p>
      <p>{p.description}</p>
      <Buy product={p} color={color} setColor={setColor} />
      {[['Fabric', p.fabric], ['Fit', p.fit]].map(([t, b]) => <details key={t} open><summary>{t}</summary><p>{b}</p></details>)}
    </div>
    <section className="related"><h2 className="serif h2">You may also like</h2><div className="grid-cards">{related.map(r => <Card key={r.slug} product={r} />)}</div></section>
  </main>;
}
