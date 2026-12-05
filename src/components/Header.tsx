'use client';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
export default function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-40 bg-green-900 text-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <Link href="/" className="text-xl md:text-2xl font-extrabold tracking-tight">🌿 Naturishpath <span className="hidden sm:inline text-amber-400 text-sm font-semibold">নাতুরিশপাথ</span></Link>
        <div className="flex-1" />
        <nav className="hidden md:flex gap-5 text-sm font-semibold"><Link href="/">হোম</Link><Link href="/shop">দোকান</Link><Link href="/track">অর্ডার ট্র্যাক</Link><Link href="/about">আমাদের সম্পর্কে</Link><Link href="/contact">যোগাযোগ</Link></nav>
        <Link href="/cart" className="relative bg-amber-500 text-green-950 font-bold px-4 py-2 rounded-full">🛒 কার্ট {count > 0 ? <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">{count}</span> : null}</Link>
      </div>
      <div className="md:hidden bg-green-800 text-xs px-4 py-1.5 flex gap-4 overflow-x-auto"><Link href="/shop">দোকান</Link><Link href="/track">অর্ডার ট্র্যাক</Link><Link href="/about">আমাদের সম্পর্কে</Link><Link href="/contact">যোগাযোগ</Link></div>
    </header>
  );
}
