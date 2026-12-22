import '@fontsource/bodoni-moda/400.css';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/cormorant-garamond/500.css';
import './globals.css';
import { StoreProvider } from '@/components/Store';
import { Nav, Overlays } from '@/components/Chrome';

export const metadata = {
  title: { default: 'CREATIVE CO. | Vintage graphic streetwear', template: '%s | CREATIVE CO.' },
  description: 'A portfolio streetwear label by Harika Kondipudi: vintage, music and anime-inspired graphic T-shirts.',
};
export default function Layout({ children }) {
  return <html lang="en"><body><StoreProvider><Nav />{children}<Overlays /></StoreProvider></body></html>;
}
