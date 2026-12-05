'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ShoppingCart, Truck, Banknote, Leaf } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { CATEGORIES } from '@/data/products';

export default function Header() {
  const { count } = useCart();
  const router = useRouter();
  const [q, setQ] = useState('');

  const goSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop');
  };

  return (
    <header className="sticky top-0 z-40 shadow-[0_4px_24px_-8px_rgba(20,83,45,0.25)]">
      {/* Top strip — delivery promise, Ghorer Bazar / UOL style */}
      <div className="bg-[#14532d] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-[11px] font-semibold sm:justify-between sm:text-xs">
          <span className="flex items-center gap-1.5"><Truck size={14} /> ঢাকায় ডেলিভারি ৳৬০ • ঢাকার বাইরে ৳১২০ • ৳২০০০+ অর্ডারে ফ্রি ডেলিভারি</span>
          <span className="hidden items-center gap-1.5 sm:flex"><Banknote size={14} /> ক্যাশ অন ডেলিভারি • bKash • Nagad</span>
        </div>
      </div>

      {/* Main white bar with the real logo */}
      <div className="bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5">
          <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Naturish Path — হোম">
            {/* Round logo on small screens, full horizontal logo on desktop */}
            <Image src="/logo-round.svg" alt="Naturish Path" width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-2 ring-[#dcfce7] md:hidden" priority />
            <Image src="/logo.svg" alt="Naturish Path — প্রকৃতির পথে বিশ্বস্ততার সাথে" width={1721} height={388} className="hidden h-11 w-auto md:block lg:h-12" priority />
            <span className="leading-tight md:hidden">
              <span className="block text-lg font-extrabold text-[#14532d]">Naturish Path</span>
              <span className="block text-[10px] font-semibold text-[#58b11f]">প্রকৃতির পথে বিশ্বস্ততার সাথে</span>
            </span>
          </Link>

          {/* Search — desktop */}
          <form onSubmit={goSearch} className="mx-auto hidden w-full max-w-xl items-center md:flex">
            <div className="relative w-full">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="পণ্য খুঁজুন — যেমন: মধু, ঘি, চিয়া সিড…"
                className="w-full rounded-full border-2 border-[#bbf7d0] bg-[#f0fdf4] py-2.5 pl-5 pr-12 text-sm outline-none transition focus:border-[#58b11f] focus:bg-white"
              />
              <button type="submit" aria-label="খুঁজুন" className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#58b11f] to-[#14532d] text-white shadow-md transition hover:scale-105">
                <Search size={16} />
              </button>
            </div>
          </form>

          <nav className="ml-auto hidden items-center gap-5 text-sm font-bold text-[#14532d] lg:flex">
            <Link href="/" className="transition hover:text-[#58b11f]">হোম</Link>
            <Link href="/shop" className="transition hover:text-[#58b11f]">দোকান</Link>
            <Link href="/track" className="transition hover:text-[#58b11f]">অর্ডার ট্র্যাক</Link>
            <Link href="/about" className="transition hover:text-[#58b11f]">আমাদের সম্পর্কে</Link>
          </nav>

          <Link href="/cart" className="relative ml-auto flex items-center gap-2 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#d97706] px-4 py-2.5 font-bold text-white shadow-[0_8px_16px_-6px_rgba(217,119,6,0.6)] transition hover:-translate-y-0.5 hover:shadow-lg md:ml-0">
            <ShoppingCart size={19} />
            <span className="hidden sm:inline">কার্ট</span>
            {count > 0 ? (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#dc2626] px-1 text-xs font-extrabold text-white ring-2 ring-white">{count}</span>
            ) : null}
          </Link>
        </div>

        {/* Search — mobile */}
        <form onSubmit={goSearch} className="px-4 pb-2.5 md:hidden">
          <div className="relative">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="পণ্য খুঁজুন — যেমন: মধু, ঘি…"
              className="w-full rounded-full border-2 border-[#bbf7d0] bg-[#f0fdf4] py-2 pl-4 pr-11 text-sm outline-none focus:border-[#58b11f] focus:bg-white"
            />
            <button type="submit" aria-label="খুঁজুন" className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#58b11f] to-[#14532d] text-white">
              <Search size={16} />
            </button>
          </div>
        </form>

        {/* Category strip — UOL "Browse All Categories" style */}
        <nav className="strip-scroll flex items-center gap-1 overflow-x-auto border-t border-[#f0fdf4] px-4 py-1.5 text-[13px] font-bold text-[#14532d]">
          <Link href="/shop" className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#14532d] px-3.5 py-1.5 text-white">
            <Leaf size={14} /> সব ক্যাটাগরি
          </Link>
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/shop?cat=${encodeURIComponent(c)}`} className="shrink-0 rounded-full px-3 py-1.5 transition hover:bg-[#f0fdf4] hover:text-[#58b11f]">
              {c}
            </Link>
          ))}
          <Link href="/contact" className="shrink-0 rounded-full px-3 py-1.5 transition hover:bg-[#f0fdf4] hover:text-[#58b11f]">যোগাযোগ</Link>
        </nav>
      </div>
    </header>
  );
}
