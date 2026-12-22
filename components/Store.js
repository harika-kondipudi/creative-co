'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { bySlug } from '@/lib/products';
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);
const KEY = 'creativeco-bag';
const valid = i => { const p = bySlug(i?.slug); return p && p.colors.includes(i.color) && p.sizes.includes(i.size) && Number.isInteger(i.qty) && i.qty > 0; };
const same = (a, b) => a.slug === b.slug && a.color === b.color && a.size === b.size;

export function StoreProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [quick, setQuick] = useState(null);
  const [toast, setToast] = useState(null);
  useEffect(() => {
    const load = () => { try { setItems(JSON.parse(localStorage.getItem(KEY) || '[]').filter(valid)); } catch {} };
    load(); setReady(true);
    addEventListener('storage', load);
    return () => removeEventListener('storage', load);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {} }, [items, ready]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3500); return () => clearTimeout(t); }, [toast]);
  const add = line => {
    setItems(list => list.some(i => same(i, line))
      ? list.map(i => same(i, line) ? { ...i, qty: Math.min(10, i.qty + line.qty) } : i)
      : [...list, line]);
    setToast({ ...line, id: Date.now() });
  };
  const setQty = (line, qty) => setItems(list => qty < 1 ? list.filter(i => !same(i, line)) : list.map(i => same(i, line) ? { ...i, qty: Math.min(10, qty) } : i));
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * bySlug(i.slug).price, 0);
  const t = toast && bySlug(toast.slug);
  return <MotionConfig reducedMotion="user"><Ctx.Provider value={{ items, add, setQty, count, total, open, setOpen, quick, setQuick }}>
    {children}
    <AnimatePresence>{t && !open && <motion.div key={toast.id} className="toast" role="status" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }}>
      <img src={t.media[toast.color].angles[0].src} alt="" />
      <p><span className="serif">{t.name}</span><br />Added to bag, size {toast.size}</p>
      <button className="under" onClick={() => { setQuick(null); setToast(null); setOpen(true); }}>View bag</button>
    </motion.div>}</AnimatePresence>
  </Ctx.Provider></MotionConfig>;
}
