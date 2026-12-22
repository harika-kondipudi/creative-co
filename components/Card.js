'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { inr } from '@/lib/products';
import { useStore } from './Store';
import Garment from './Garment';

export default function Card({ product: p }) {
  const { setQuick } = useStore();
  const angles = p.media[p.colors[0]].angles;
  const S = '(max-width:768px) 100vw, 25vw';
  return <motion.article className="card" initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .8, ease: [.2,.8,.2,1] }}>
    <Link href={`/product/${p.slug}`} className={`stage plate ${angles.length > 1 ? 'swap' : ''}`} aria-label={p.name}>
      <span className="face a"><Garment product={p} sizes={S} /></span>
      {angles.length > 1 && <span className="face b"><Garment product={p} src={angles[1].src} label={angles[1].label} sizes={S} /></span>}
    </Link>
    <div className="row"><h3 className="serif">{p.name}</h3><p>{inr(p.price)}</p></div>
    <div className="row muted"><span>{p.colors.join(', ')}</span><span>{angles.length > 1 ? 'Rotating view' : 'Sizes XS to XXL'}</span></div>
    <div className="actions">
      <button onClick={() => setQuick(p.slug)}>Quick view</button>
      <Link href={`/product/${p.slug}`}>View details</Link>
      {/* a size is required, so this opens the size picker */}
      <button onClick={() => setQuick(p.slug)}>Add to bag</button>
    </div>
  </motion.article>;
}
