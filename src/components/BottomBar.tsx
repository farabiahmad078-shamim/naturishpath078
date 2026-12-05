'use client';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { formatTk } from '@/data/products';
export default function BottomBar() {
  const { count, total } = useCart();
  if (count === 0) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t shadow-lg px-4 py-3 flex items-center justify-between">
      <div><div className="text-xs text-stone-500">{count}টি পণ্য</div><div className="font-extrabold text-green-900">{formatTk(total)}</div></div>
      <Link href="/cart" className="bg-amber-500 text-green-950 font-bold px-6 py-2.5 rounded-full">কার্ট দেখুন →</Link>
    </div>
  );
}
