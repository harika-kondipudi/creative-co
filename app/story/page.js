import Link from 'next/link';
import { Footer } from '@/components/Chrome';
export const metadata = { title: 'Our story' };
export default function Page() {
  return <><main className="page prose"><h1 className="display">Our story</h1>
    <p className="quote">Clothes with a memory.</p>
    <p>CREATIVE CO. is a streetwear label concept created by Harika Kondipudi for her portfolio. It draws on record sleeves, photocopied zines, manga and vintage sportswear, mostly in relaxed shapes.</p>
    <p>The pieces are minimal where they can be and loud where the artwork asks for it.</p>
    <Link className="btn" href="/shop">Shop the collection</Link></main><Footer /></>;
}
