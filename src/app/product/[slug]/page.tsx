'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Star, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { getProduct, PRODUCTS, formatTk } from '@/data/products';
import { useCart } from '@/lib/cart';
import ProductImage from '@/components/ProductImage';
import ProductCard from '@/components/ProductCard';
export default function ProductPage() {
  const { slug } = useParams() as { slug: string };
  const p = getProduct(slug);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  if (!p) return <div className="max-w-6xl mx-auto px-4 py-10">পণ্যটি পাওয়া যায়নি। <Link href="/shop" className="text-amber-600 font-bold">দোকানে ফিরুন</Link></div>;
  const related = PRODUCTS.filter(x => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <p className="text-sm text-stone-500"><Link href="/">হোম</Link> / <Link href="/shop">দোকান</Link> / {p.category} / <b className="text-green-900">{p.name}</b></p>
      <div className="grid md:grid-cols-2 gap-8 mt-4">
        <div className="bg-white rounded-3xl overflow-hidden border border-amber-100"><ProductImage src={p.image} alt={p.name} className="w-full aspect-square object-cover" /></div>
        <div>
          {p.badge ? <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">{p.badge}</span> : null}
          <h1 className="text-3xl font-extrabold text-green-900 mt-3">{p.name}</h1>
          <p className="text-stone-500">{p.en} • {p.weight}</p>
          <p className="mt-2 flex items-center gap-1 text-amber-600 font-bold"><Star size={16} className="fill-amber-500 text-amber-500" /> {p.rating} <span className="font-normal text-stone-500">({p.reviews}টি রিভিউ)</span></p>
          <div className="flex items-baseline gap-3 mt-4"><span className="text-3xl font-extrabold text-green-900">{formatTk(p.price)}</span>{p.oldPrice ? <span className="text-lg text-stone-400 line-through">{formatTk(p.oldPrice)}</span> : null}</div>
          <p className="mt-4 text-stone-700 leading-relaxed">{p.desc}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-green-800 bg-green-50 border border-green-100 rounded-xl p-3">
            <span className="flex items-center gap-1"><Check size={15} /> স্টকে আছে</span>
            <span className="flex items-center gap-1"><Check size={15} /> সারা দেশে ডেলিভারি</span>
            <span className="flex items-center gap-1"><Check size={15} /> ক্যাশ অন ডেলিভারি</span>
          </div>
          <div className="flex items-center gap-3 mt-6">
            <div className="flex items-center border rounded-xl bg-white"><button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 font-bold">−</button><span className="px-3 font-bold">{qty}</span><button onClick={() => setQty(qty + 1)} className="px-4 py-3 font-bold">+</button></div>
            <button onClick={() => { add(p, qty); setAdded(true); }} className="flex-1 bg-green-900 text-white font-bold py-3.5 rounded-xl">কার্টে যোগ করুন</button>
          </div>
          {added ? <p className="mt-3 flex items-center gap-1.5 text-green-700 font-bold"><Check size={17} /> কার্টে যোগ হয়েছে! <Link href="/cart" className="underline flex items-center gap-1">কার্ট দেখুন <ArrowRight size={15} /></Link></p> : null}
          <a href={`https://wa.me/?text=${encodeURIComponent('আমি Naturishpath থেকে ' + p.name + ' (' + formatTk(p.price) + ') অর্ডার করতে চাই।')}`} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 border border-green-900 text-green-900 font-bold py-3 rounded-xl transition hover:bg-green-50"><MessageCircle size={18} /> WhatsApp-এ অর্ডার করুন</a>
          <div className="mt-6"><h3 className="font-bold text-green-900">ডেলিভারি</h3><p className="text-sm text-stone-600 mt-1">ঢাকায় ৳৬০, ঢাকার বাইরে ৳১২০। ৳২০০০+ অর্ডারে ফ্রি ডেলিভারি।</p></div>
        </div>
      </div>
      <div className="mt-10 bg-white rounded-3xl border border-amber-100 p-6"><h2 className="text-xl font-extrabold text-green-900">রিভিউ</h2><p className="text-sm text-stone-600 mt-2 flex flex-wrap items-center gap-1"><Star size={15} className="fill-amber-500 text-amber-500" /> {p.rating} গড় রেটিং — {p.reviews}টি রিভিউ। “পণ্যটা খাঁটি, প্যাকেজিং ভালো।” — যাচাইকৃত ক্রেতা</p></div>
      {related.length > 0 ? <div className="mt-10"><h2 className="text-xl font-extrabold text-green-900">একই ক্যাটাগরির আরও পণ্য</h2><div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">{related.map(x => <ProductCard key={x.slug} p={x} />)}</div></div> : null}
      <div className="sticky bottom-16 md:bottom-4 mt-8 bg-white border rounded-2xl shadow p-3 flex items-center justify-between"><span className="font-extrabold text-green-900 text-lg">{formatTk(p.price * qty)}</span><button onClick={() => { add(p, qty); setAdded(true); }} className="bg-amber-500 text-green-950 font-bold px-6 py-3 rounded-full">কার্টে যোগ করুন</button></div>
    </div>
  );
}
