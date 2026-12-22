export const SIZES = ['XS','S','M','L','XL','XXL'];
export const COLORS = { Black:'#141414', 'Heather grey':'#bdbab8', Brown:'#3a241a', Navy:'#1d2440', Blue:'#3d5577', Charcoal:'#444240', 'Washed black':'#2b2a29', Grey:'#97938d', Cream:'#eee4cd', 'Off-white':'#efece4', White:'#f8f8f6', Olive:'#8d9270' };
export const CATEGORIES = ['Graphic','Vintage','Music','Anime','Oversized','Minimal'];
const slugify = f => f;
const file = f => `/products/${f}.webp`;
// Angle order follows the way the garment faces, so dragging turns it one direction.
const turn = (slug, order) => order.map(k => ({ label: { front:'Front', back:'Back', left:'Left side', right:'Right side' }[k], src: file(`${slug}-${k}`) }));
const GREY = ['front','left','back','right'], PASTEL = ['front','right','back','left'];
const closeups = slug => [{ label:'Print close-up', src:file(`${slug}-print`), cover:true }, { label:'Fabric detail', src:file(`${slug}-fabric`), cover:true }];
const p = (slug, name, price, color, cats, about, extra = {}) => ({
  slug: slugify(slug), name, price, colors: [color], categories: cats, sizes: SIZES, image: file(slug), media: { [color]: { angles: [{ label:'Front', src: file(slug) }], extras: [] } },
  description: about,
  fabric: 'Cotton jersey. Demonstration copy: composition and weight are not confirmed.',
  fit: cats.includes('Oversized') ? 'Relaxed, oversized fit with a dropped shoulder.' : 'Regular fit. Take your usual size.',
  ...extra,
});
const fitted = { fit: 'Fitted cut that follows the waist.' };
export const PRODUCTS = [
  p('decision','Decision Tee',2400,'Navy',['Graphic','Vintage','Oversized'],'Mountains, a rising sun and a line about choosing wisely, printed in bone on navy.',{ isNew:true, views:{ Navy:{ angles:turn('decision',GREY), extras:closeups('decision') } } }),
  p('better-right','Better, Right? Tee',2400,'Brown',['Graphic','Oversized'],'A serif question broken up by torn photocopied eyes, printed in bone on deep brown.',{ isNew:true, views:{ Brown:{ angles:turn('better-right',GREY), extras:[...closeups('better-right'), { label:'Styled', src:file('better-right-styled'), cover:true }] } } }),
  p('warrior-star','Warrior Star Tee',2450,'Off-white',['Music','Graphic','Oversized'],'Headphones and stacked type in oxblood and slate across the chest.',{ isNew:true, views:{ 'Off-white':{ angles:turn('warrior-star',GREY), extras:closeups('warrior-star') } } }),
  p('music-soul','Music Soothes My Soul Tee',2350,'Heather grey',['Music','Graphic','Oversized'],'Hand-drawn headphones wrapped in tall white lettering on heather grey.',{ isNew:true, views:{ 'Heather grey':{ angles:turn('music-soul',PASTEL), extras:[] } } }),
  p('radiohead-ok','Radiohead OK Computer Tee',2500,'Washed black',['Music','Vintage','Oversized'],'Faded blue lettering, a profile portrait and scratched grid lines.',{ isNew:true, views:{ 'Washed black':{ angles:turn('radiohead-ok',PASTEL), extras:[] } } }),
  p('star-girl','Star Girl Baby Tee',2200,'Brown',['Graphic','Vintage','Minimal'],'A distressed cream star with block lettering, on a close-cut brown tee.',{ ...fitted, isNew:true, views:{ Brown:{ angles:turn('star-girl',PASTEL), extras:[] } } }),
  p('radiohead-fast-track','Radiohead Fast Track Tee',2500,'Washed black',['Music','Graphic','Oversized'],'A dense zine-style collage and caption in faded cream.',{ views:{
    'Washed black':{ angles:turn('radiohead-fast-track',PASTEL), extras:[] },
    Black:{ angles:[{ label:'Front', src:file('radiohead-fast-track-black') }], extras:[{ label:'Second photo', src:file('radiohead-fast-track-black-2') }] } } }),
  p('red-star-portrait','Red Star Portrait Tee',2400,'Washed black',['Graphic','Vintage','Oversized'],'A sepia portrait with a dripping red star on a washed black ground.',{ isNew:true }),
  p('akogareru','Akogareru Tee',2300,'Black',['Anime','Graphic','Oversized'],'Halftone portrait, red Japanese lettering and a single star.',{ isNew:true }),
  p('pocket-cat','Pocket Cat Tee',2250,'Cream',['Anime','Graphic','Oversized'],'A small cat in a bag, surrounded by hand-set notes in Japanese and English.',{ isNew:true }),
  p('stare-the-abyss','Stare the Abyss Tee',2200,'Cream',['Graphic','Oversized'],'A two-headed black cat under arched lettering.'),
  p('break-the-chains','Break the Chains Tee',2350,'Washed black',['Vintage','Graphic','Oversized'],'A grid of photocopied frames cut through with red hand lettering.'),
  p('spider','Spider Script Tee',2250,'Cream',['Graphic','Oversized'],'A long-legged spider over fine serif text.'),
  p('saint-valentine','Saint Valentine Tee',2150,'White',['Anime','Graphic'],'A full-front manga illustration with blackletter down one side.',fitted),
  p('campfire-ringer','Campfire Ringer Tee',2100,'Blue',['Graphic','Vintage'],'A bear with a guitar in cream line work, finished with contrast ringer trims.'),
  p('radiohead-sketch','Radiohead Sketch Tee',2400,'Cream',['Music','Vintage'],'A scratchy black ink drawing on aged cream.'),
  p('nirvana','Nirvana Angel Tee',2500,'Charcoal',['Music','Vintage'],'The winged figure and tall serif wordmark in weathered tones.'),
  p('velvet-underground','Velvet Underground Tee',2350,'Off-white',['Music','Vintage'],'A high-contrast band photograph under rounded lettering.'),
  p('lana-del-rey','Lana Del Rey Portrait Tee',2300,'Cream',['Music','Vintage'],'A sepia photograph framed beneath condensed capitals.'),
  p('ghostbusters','Ghostbusters Vintage Tee',2450,'Navy',['Vintage','Graphic'],'The cracked, well-worn logo print on faded navy.'),
  p('star-raglan','Black Star Raglan Tee',2100,'Grey',['Minimal','Oversized'],'One black star on heather grey with contrast raglan sleeves.'),
  p('olive-stripe','Olive Stripe Tee',2000,'Olive',['Minimal','Oversized'],'Thin black stripes on washed olive with a black collar.'),
  p('track-jersey','Navy Track Jersey',2500,'Navy',['Oversized','Vintage'],'A sports jersey cut with white piping and a chest print.'),
];
for (const x of PRODUCTS) {
  if (x.views) { x.media = x.views; x.colors = Object.keys(x.views); delete x.views; }
  x.image = x.media[x.colors[0]].angles[0].src;
}
export const bySlug = s => PRODUCTS.find(x => x.slug === s);
export const inr = n => '₹' + n.toLocaleString('en-IN');
