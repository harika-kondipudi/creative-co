'use client';
import { useRef, useState } from 'react';
import Garment from './Garment';
import { Modal } from './Chrome';

const STEP = 60; // pixels of drag per angle

// Multi-angle viewer built from photographs. It is not a 3D model.
export default function Spin({ product, color, mini, full, onClose }) {
  const { angles, extras } = product.media[color];
  const [at, setAt] = useState(0);
  const [extra, setExtra] = useState(null);
  const [zoom, setZoom] = useState(false);
  const [pan, setPan] = useState({ x: 50, y: 40 });
  const [big, setBig] = useState(false);
  const drag = useRef(null);
  const n = angles.length, spins = n > 1;
  const go = i => { setExtra(null); setAt(((i % n) + n) % n); };
  const point = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const clamp = v => Math.max(0, Math.min(100, v));
    setPan({ x: clamp((e.clientX - r.left) / r.width * 100), y: clamp((e.clientY - r.top) / r.height * 100) });
  };
  const down = e => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, at }; if (zoom) point(e); };
  const move = e => {
    if (zoom) { if (e.pointerType === 'mouse' || drag.current) point(e); return; }
    if (drag.current && spins && !extra) go(drag.current.at + Math.round((e.clientX - drag.current.x) / STEP));
  };
  const up = () => (drag.current = null);
  const key = e => {
    if (e.key === 'ArrowRight') go(at + 1);
    else if (e.key === 'ArrowLeft') go(at - 1);
    else return;
    e.preventDefault();
  };
  const label = extra ? extra.label : angles[at].label;
  return <div className={`spin ${full ? 'is-full' : ''}`}>
    <div className={`stage plate viewer ${zoom ? 'zoomed' : ''} ${spins && !extra ? 'turnable' : ''}`} tabIndex={0} role="group"
      aria-label={`${product.name}, ${label}.${spins ? ' Drag or use the arrow keys to rotate.' : ''}`}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key} onDoubleClick={() => setZoom(!zoom)}>
      <div className="layer" style={{ transform: `scale(${zoom ? 2.4 : 1})`, transformOrigin: `${pan.x}% ${pan.y}%` }}>
        {angles.map((a, i) => <div key={a.src} className={`frame-shot ${!extra && i === at ? 'on' : ''}`} aria-hidden={!!extra || i !== at}>
          <Garment product={product} src={a.src} label={a.label} priority={!mini && i === 0} eager />
        </div>)}
        {extra && <div className="frame-shot on" key={extra.src}><Garment product={product} src={extra.src} label={extra.label} cover={extra.cover} eager /></div>}
      </div>
    </div>
    <p className="hint" aria-live="polite">{label}{zoom ? '. Drag to inspect.' : spins && !extra ? '. Drag to rotate.' : ''}</p>
    <div className="controls">
      {spins && <><button onClick={() => go(at - 1)} aria-label="Previous angle">←</button>
        {angles.map((a, i) => <button key={a.src} aria-pressed={!extra && i === at} onClick={() => go(i)}>{a.label}</button>)}
        <button onClick={() => go(at + 1)} aria-label="Next angle">→</button></>}
    </div>
    <div className="controls">
      {!mini && extras.length > 0 && <>{!spins && <button aria-pressed={!extra} onClick={() => setExtra(null)}>Front</button>}
        {extras.map(x => <button key={x.src} aria-pressed={extra?.src === x.src} onClick={() => { setExtra(x); setZoom(false); }}>{x.label}</button>)}</>}
      <button onClick={() => setZoom(!zoom)}>{zoom ? 'Zoom out' : 'Zoom in'}</button>
      {!mini && !full && <button onClick={() => setBig(true)}>Full screen</button>}
      {full && <button onClick={onClose}>Close</button>}
    </div>
    {!mini && !full && <Modal open={big} onClose={() => setBig(false)} className="fullscreen" label={`${product.name}, full screen`}>
      <Spin product={product} color={color} full onClose={() => setBig(false)} />
    </Modal>}
  </div>;
}
