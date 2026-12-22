'use client';
import { useState } from 'react';
import { COLORS, SIZES } from '@/lib/products';
import { useStore } from './Store';
import { flyToBag, Modal } from './Chrome';

const GUIDE = [['XS',38,25],['S',40,26],['M',42,27],['L',44,28],['XL',46,29],['XXL',48,30]];

export default function Buy({ product, color, setColor }) {
  const { add } = useStore();
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [guide, setGuide] = useState(false);
  const submit = e => {
    if (!size) return setNote('Choose a size first.');
    add({ slug: product.slug, color, size, qty });
    setNote(`Added to bag: ${color.toLowerCase()}, size ${size}.`);
    flyToBag(e.currentTarget);
  };
  return <div className="buy">
    <fieldset><legend>Colour: {color}</legend>
      {product.colors.map(c => <button key={c} className="swatch" style={{ background: COLORS[c] }} aria-label={c} aria-pressed={c === color} onClick={() => setColor(c)} />)}
    </fieldset>
    <fieldset><legend>Size</legend>
      {SIZES.map(s => <button key={s} className="size" aria-pressed={s === size} onClick={() => { setSize(s); setNote(''); }}>{s}</button>)}
      <button className="under" onClick={() => setGuide(true)}>Size guide</button>
    </fieldset>
    <div className="qty"><span>Quantity</span>
      <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span>
      <button aria-label="Increase quantity" onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
    </div>
    <button className="btn solid" onClick={submit}>Add to bag</button>
    <p role="status" className="muted">{note}</p>
    <Modal open={guide} onClose={() => setGuide(false)} className="guide" label="Size guide">
      <div className="pad"><h2 className="serif h2">Size guide</h2><p className="muted">Demonstration measurements in inches.</p>
        <table><thead><tr><th>Size</th><th>Chest</th><th>Length</th></tr></thead><tbody>{GUIDE.map(r => <tr key={r[0]}>{r.map(v => <td key={v}>{v}</td>)}</tr>)}</tbody></table>
        <button className="btn" onClick={() => setGuide(false)}>Close</button></div>
    </Modal>
  </div>;
}
