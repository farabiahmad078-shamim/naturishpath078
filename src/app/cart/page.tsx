'use client';
import Link from 'next/link';
import { ArrowRight, PartyPopper } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { formatTk } from '@/data/products';
import ProductImage from '@/components/ProductImage';
export default function CartPage() {
  const { items, setQty, remove, total } = useCart();
  if (items.length === 0) return <div className="max-w-6xl mx-auto px-4 py-16 text-center"><h1 className="text-2xl font-extrabold text-green-900">কার্ট খালি</h1><p className="text-stone-500 mt-2">এখনো কোনো পণ্য যোগ করেননি।</p><Link href="/shop" className="inline-block mt-6 bg-green-900 text-white font-bold px-6 py-3 rounded-full">কেনাকাটা শুরু করুন</Link></div>;
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-extrabold text-green-900">আপনার কার্ট</h1>
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <div className="md:col-span-2 space-y-3">
          {items.map(({ product: p, qty }) => (
            <div key={p.slug} className="bg-white rounded-2xl border p-3 flex gap-3 items-center">
              <ProductImage src={p.image} alt={p.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
              <div className="flex-1"><Link href={`/product/${p.slug}`} className="font-bold text-green-900">{p.name}</Link><div className="text-sm text-stone-500">{formatTk(p.price)} • {p.weight}</div>
                <div className="flex items-center gap-2 mt-2"><button onClick={() => setQty(p.slug, qty - 1)} className="border rounded-lg px-3 py-1 font-bold">−</button><span className="font-bold">{qty}</span><button onClick={() => setQty(p.slug, qty + 1)} className="border rounded-lg px-3 py-1 font-bold">+</button><button onClick={() => remove(p.slug)} className="text-red-600 text-sm font-bold ml-2">সরান</button></div></div>
              <div className="font-extrabold text-green-900">{formatTk(p.price * qty)}</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-2xl border p-5 h-fit">
          <h2 className="font-extrabold text-green-900 text-lg">অর্ডার সারাংশ</h2>
          <div className="flex justify-between mt-3 text-sm"><span>সাবটোটাল</span><span>{formatTk(total)}</span></div>
          <div className="flex justify-between mt-1 text-sm"><span>ডেলিভারি</span><span>চেকআউটে হিসাব হবে</span></div>
          {total >= 2000 ? <p className="flex items-center gap-1.5 text-green-700 text-sm font-bold mt-2"><PartyPopper size={16} /> অভিনন্দন! ফ্রি ডেলিভারি পাবেন।</p> : <p className="text-sm text-stone-500 mt-2">আর {formatTk(2000 - total)}-এর পণ্য নিলে ফ্রি ডেলিভারি!</p>}
          <Link href="/checkout" className="mt-5 flex items-center justify-center gap-1.5 bg-amber-500 text-green-950 font-bold py-3 rounded-xl transition hover:bg-amber-400">চেকআউট করুন <ArrowRight size={17} /></Link>
          <Link href="/shop" className="block text-center mt-2 text-green-900 font-bold text-sm">আরও কিনুন</Link>
        </div>
      </div>
    </div>
  );
}
