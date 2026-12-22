'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS, bySlug, inr } from '@/lib/products';
import { useStore } from './Store';
import Garment from './Garment';
import Intro from './Intro';
import Spin from './Spin';
import { Footer } from './Chrome';

export default function Home() {
  const root = useRef(null);
  const { setQuick } = useStore();
  const fresh = ['decision','music-soul','radiohead-ok','star-girl','better-right','warrior-star'].map(bySlug);
  const featured = ['radiohead-ok','decision','star-girl','warrior-star','radiohead-fast-track'].map(bySlug);
  const vintage = ['better-right','decision','nirvana'].map(bySlug);
  const [hero, left, right] = ['music-soul', 'star-girl', 'better-right'].map(bySlug);
  const toCollection = () => document.getElementById('collection').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const [n, setN] = useState(0);
  const [f, setF] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.rise').forEach(el => gsap.from(el, { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
      gsap.utils.toArray('.drift').forEach(el => gsap.fromTo(el, { yPercent: 8 }, { yPercent: -8, ease: 'none', scrollTrigger: { trigger: el.closest('.slide'), scrub: true } }));
    }, root);
    return () => ctx.revert();
  }, []);
  const a = fresh[n];
  return <>
    <Intro />
    <div id="home" ref={root}>
      <section className="slide hero">
        <div className="hero-art">
          <div className="hero-shot drift"><Garment product={hero} priority /></div>
          <Link href={`/product/${left.slug}`} className="float f1 stage" aria-label={left.name}><Garment product={left} sizes="25vw" /></Link>
          <Link href={`/product/${right.slug}`} className="float f2 stage" aria-label={right.name}><Garment product={right} sizes="25vw" /></Link>
        </div>
        <div className="hero-copy">
          <h1 className="giant">CREATIVE<br />CO.</h1>
          <p className="lede">Vintage-minded graphic streetwear, by Harika Kondipudi.</p>
          <button className="btn solid" onClick={toCollection}>View collection</button>
        </div>
      </section>
      <section className="slide split arrivals">
        <Link href={`/product/${a.slug}`} className="stage plate big zoomy" key={a.slug} aria-label={a.name}><Garment product={a} /></Link>
        <div className="pad mid">
          <h2 className="display rise">New arrivals</h2>
          <p className="serif h2">{a.name}</p><p>{inr(a.price)}</p>
          <div className="picker">{fresh.map((p, i) => <button key={p.slug} aria-pressed={i === n} onClick={() => setN(i)}>{p.name.replace(/ (Back-Print |Baby )?Tee$/, '')}</button>)}</div>
          <Link className="btn" href="/shop?new=1">Explore collection</Link>
        </div>
      </section>
      <section className="slide edit" id="collection">
        <h2 className="display rise">The streetwear collection</h2>
        <div className="trio">{vintage.map((p, i) => <Link key={p.slug} href={`/product/${p.slug}`} className={`tile t${i}`}>
          <div className="stage drift"><Garment product={p} sizes="(max-width:900px) 50vw, 33vw" /></div><span className="serif">{p.name}</span></Link>)}</div>
        <Link className="btn" href="/shop">Shop all pieces</Link>
      </section>
      <section className="slide split featured">
        <div className="pad mid">
          <h2 className="display rise">Featured products</h2>
          <ul className="list">{featured.map((p, i) => <li key={p.slug}>
            <button onMouseEnter={() => setF(i)} onFocus={() => setF(i)} onClick={() => setF(i)} aria-pressed={i === f}><span className="serif">{p.name}</span><span>{inr(p.price)}</span></button>
          </li>)}</ul>
          <div className="row start"><Link className="btn solid" href={`/product/${featured[f].slug}`}>View product</Link><button className="btn" onClick={() => setQuick(featured[f].slug)}>Quick view</button></div>
        </div>
        <div className="pad"><Spin key={featured[f].slug} product={featured[f]} color={featured[f].colors[0]} mini /></div>
      </section>
      <section className="slide story">
        <h2 className="display rise">Our story</h2>
        <p className="quote rise">Clothes with a memory: old record sleeves, late-night drawings and the shirt you never gave back.</p>
        <p>CREATIVE CO. is an independent label by Harika Kondipudi.</p>
        <Link className="btn" href="/story">Discover our story</Link>
      </section>
      <Footer />
    </div>
  </>;
}
