'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Intro() {
  const root = useRef(null), tl = useRef(null);
  const [done, setDone] = useState(false);
  const finish = () => {
    tl.current?.kill();
    gsap.set(document.getElementById('home'), { clearProps: 'all' });
    document.body.style.overflow = '';
    try { sessionStorage.setItem('cc-intro', '1'); } catch {}
    setDone(true);
  };
  useLayoutEffect(() => {
    let seen; try { seen = sessionStorage.getItem('cc-intro'); } catch {}
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { setDone(true); return; }
    document.body.style.overflow = 'hidden';
    const home = document.getElementById('home');
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ onComplete: finish })
        .set(home, { scale: 1.25, opacity: 0 })
        .fromTo('.ch', { opacity: 0, z: -400, filter: 'blur(8px)' }, { opacity: 1, z: 0, filter: 'blur(0px)', duration: 1.8, stagger: .07, ease: 'power2.out' }, .3)
        .to('.intro-words', { scale: 1.18, duration: 1.2, ease: 'sine.inOut' }, '-=.6')
        .to('.intro-words', { scale: 45, duration: 1.7, ease: 'expo.in' })
        .to(root.current, { opacity: 0, duration: .6 }, '-=.35')
        .to(home, { scale: 1, opacity: 1, duration: 1.4, ease: 'expo.out' }, '<');
    }, root);
    return () => { ctx.revert(); document.body.style.overflow = ''; };
  }, []);
  if (done) return null;
  return <div className="intro" ref={root}>
    <h2 className="intro-words" aria-label="HARIKA CREATIVE CO.">
      {['HARIKA', 'CREATIVE CO.'].map(w => <span className="word" key={w} aria-hidden="true">{[...w].map((c, i) => <span className="ch" key={i}>{c === ' ' ? '\u00a0' : c}</span>)}</span>)}
    </h2>
    <button className="skip" onClick={finish}>Skip intro</button>
    <noscript><style>{'.intro{display:none}'}</style></noscript>
  </div>;
}
