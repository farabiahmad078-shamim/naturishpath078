'use client';
import Link from 'next/link';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { formatTk } from '@/data/products';

export default function BottomBar() {
  const { count, total } = useCart();
  if (count === 0) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#bbf7d0] bg-white/95 px-4 py-3 shadow-[0_-8px_24px_-8px_rgba(20,83,45,0.3)] backdrop-blur md:hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#58b11f] to-[#14532d] text-white"><ShoppingCart size={18} /></span>
          <div>
            <div className="text-xs text-stone-500">{count}টি পণ্য</div>
            <div className="font-extrabold text-[#14532d]">{formatTk(total)}</div>
          </div>
        </div>
        <Link href="/cart" className="flex items-center gap-1.5 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#d97706] px-6 py-2.5 font-bold text-white shadow-md transition active:scale-95">
          কার্ট দেখুন <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
