import Image from 'next/image';

// Always the uploaded photograph. Studio cut-outs float on the plate; close-ups fill it.
export default function Garment({ product, src, cover, label, priority, eager, sizes = '(max-width:768px) 100vw, 50vw' }) {
  return <Image src={src || product.image} alt={`${product.name}${label ? `, ${label.toLowerCase()}` : ''}`} fill sizes={sizes} priority={priority}
    loading={priority ? undefined : eager ? 'eager' : 'lazy'} quality={90} draggable={false} className={cover ? 'object-cover' : 'object-contain cut'} />;
}
