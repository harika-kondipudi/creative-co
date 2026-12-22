'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { bySlug, inr, COLORS } from '@/lib/products';
import { useStore } from './Store';
import Garment from './Garment';
import Buy from './Buy';

const LINKS = [['/', 'Home'], ['/shop', 'Shop'], ['/shop?new=1', 'New Arrivals'], ['/collections', 'Collections'], ['/story', 'Our Story'], ['/contact', 'Contact']];

// Modal dialog on the native <dialog>: focus trapping and Escape come with it.
export function Modal({ open, onClose, className, label, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return <dialog ref={ref} className={className} aria-label={label} onClose={onClose} onClick={e => e.target === ref.current && onClose()}>{open && children}</dialog>;
}

export function Nav() {
  const { count, setOpen, setQuick } = useStore();
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  useEffect(() => { setMenu(false); setOpen(false); setQuick(null); }, [path]);
  const links = LINKS.map(([href, label]) => <Link key={label} href={href} onClick={() => setMenu(false)} aria-current={href === path ? 'page' : undefined}>{label}</Link>);
  return (
    <header className="nav">
      <button className="md-hide" onClick={() => setMenu(true)}>Menu</button>
      <Link href="/" className="wordmark">CREATIVE CO.</Link>
      <nav className="links" aria-label="Main">{links}</nav>
      <button id="bag-button" onClick={() => setOpen(true)}>Bag <span aria-live="polite">({count})</span></button>
      <Modal open={menu} onClose={() => setMenu(false)} className="menu" label="Menu">
        <button onClick={() => setMenu(false)}>Close</button>
        <nav>{links}</nav>
      </Modal>
    </header>
  );
}

export function BagLines() {
  const { items, setQty, setOpen } = useStore();
  return <ul>{items.map(i => { const p = bySlug(i.slug); return (
    <li key={i.slug + i.color + i.size} className="line">
      <Link href={`/product/${p.slug}`} onClick={() => setOpen(false)} className="thumb"><Garment product={p} src={p.media[i.color].angles[0].src} sizes="96px" /></Link>
      <div>
        <p className="serif">{p.name}</p>
        <p className="muted">{i.color}, size {i.size}. {inr(p.price)} each</p>
        <div className="qty">
          <button aria-label={`One fewer ${p.name}`} onClick={() => setQty(i, i.qty - 1)}>−</button>
          <span>{i.qty}</span>
          <button aria-label={`One more ${p.name}`} onClick={() => setQty(i, i.qty + 1)} disabled={i.qty >= 10}>+</button>
          <button className="under" onClick={() => setQty(i, 0)}>Remove</button>
        </div>
      </div>
      <p>{inr(p.price * i.qty)}</p>
    </li>); })}</ul>;
}

export function Overlays() {
  const { open, setOpen, items, total, quick, setQuick } = useStore();
  const p = quick && bySlug(quick);
  const [color, setColor] = useState(null);
  useEffect(() => setColor(null), [quick]);
  return <>
    <Modal open={open} onClose={() => setOpen(false)} className="drawer" label="Shopping bag">
      <div className="drawer-head"><h2 className="serif">Your bag</h2><button onClick={() => setOpen(false)}>Close</button></div>
      {items.length ? <>
        <BagLines />
        <div className="drawer-foot">
          <p className="row"><span>Total</span><span>{inr(total)}</span></p>
          <button className="btn solid" onClick={() => setOpen(false)}>Continue browsing</button>
          <p className="muted">Portfolio demonstration. Nothing here is for sale.</p>
        </div>
      </> : <><p className="muted">Your bag is empty.</p><Link className="btn" href="/shop" onClick={() => setOpen(false)}>Shop the collection</Link></>}
    </Modal>
    <Modal open={!!p} onClose={() => setQuick(null)} className="quick" label="Quick view">
      {p && <div className="quick-grid">
        <div className="stage plate"><Garment product={p} src={p.media[color && p.media[color] ? color : p.colors[0]].angles[0].src} /></div>
        <div className="pad">
          <button className="under right" onClick={() => setQuick(null)}>Close</button>
          <h2 className="serif h2">{p.name}</h2><p>{inr(p.price)}</p>
          <Buy key={p.slug} product={p} color={color && p.media[color] ? color : p.colors[0]} setColor={setColor} />
          <Link className="under" href={`/product/${p.slug}`} onClick={() => setQuick(null)}>View details</Link>
        </div>
      </div>}
    </Modal>
  </>;
}

export function Footer() {
  return (
    <footer className="footer">
      <p className="giant">CREATIVE CO.</p>
      <div className="footer-grid">
        <p>Created by Harika Kondipudi</p>
        <Link href="/story">About</Link>
        <Link href="/contact">Contact</Link>
        <a href="https://www.linkedin.com/in/harika-kondipudi-124264394/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="mailto:harikakondipudi31@gmail.com">harikakondipudi31@gmail.com</a>
      </div>
      <p className="muted">© {new Date().getFullYear()} CREATIVE CO. A portfolio demonstration; nothing is for sale. Band and film artwork belongs to its owners.</p>
    </footer>
  );
}

export function flyToBag(from) {
  const to = document.getElementById('bag-button');
  if (!from || !to || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const dot = document.createElement('div');
  dot.className = 'fly';
  (from.closest('dialog') || document.body).appendChild(dot);
  gsap.fromTo(dot, { x: a.left + a.width / 2, y: a.top, scale: 1 },
    { x: b.left + b.width / 2, y: b.top + b.height / 2, scale: .3, duration: .7, ease: 'power3.inOut', onComplete: () => dot.remove() });
  gsap.fromTo(to, { scale: 1.3 }, { scale: 1, delay: .65, duration: .4 });
}
