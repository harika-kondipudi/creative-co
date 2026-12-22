'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PRODUCTS, CATEGORIES, COLORS, SIZES } from '@/lib/products';
import Card from './Card';

export default function Shop() {
  const q = useSearchParams(), router = useRouter();
  const col = q.get('category') || '', isNew = q.get('new') === '1';
  const [color, setColor] = useState(''), [size, setSize] = useState(''), [sort, setSort] = useState('');
  let list = PRODUCTS.filter(p => (!col || p.categories.includes(col)) && (!isNew || p.isNew) && (!color || p.colors.includes(color)) && (!size || p.sizes.includes(size)));
  if (sort) list = [...list].sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price);
  const go = url => router.replace(url, { scroll: false });
  const select = (label, value, set, options) => <label>{label}<select value={value} onChange={e => set(e.target.value)}><option value="">All</option>{options.map(o => <option key={o}>{o}</option>)}</select></label>;
  return <main className="page">
    <h1 className="display">{isNew ? 'New arrivals' : col || 'The shop'}</h1>
    <div className="filters">
      <div className="tabs">
        <button aria-pressed={!col && !isNew} onClick={() => go('/shop')}>Everything</button>
        {CATEGORIES.map(c => <button key={c} aria-pressed={c === col} onClick={() => go(`/shop?category=${c}`)}>{c}</button>)}
      </div>
      <div className="selects">
        {select('Colour', color, setColor, Object.keys(COLORS))}
        {select('Size', size, setSize, SIZES)}
        <label>Sort<select value={sort} onChange={e => setSort(e.target.value)}><option value="">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></label>
      </div>
    </div>
    {list.length ? <div className="grid-cards">{list.map(p => <Card key={p.slug} product={p} />)}</div>
      : <p>No pieces match. <button className="under" onClick={() => { setColor(''); setSize(''); go('/shop'); }}>Clear filters</button></p>}
  </main>;
}
