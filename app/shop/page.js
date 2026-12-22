import { Suspense } from 'react';
import Shop from '@/components/Shop';
import { Footer } from '@/components/Chrome';
export const metadata = { title: 'Shop' };
export default function Page() { return <><Suspense><Shop /></Suspense><Footer /></>; }
