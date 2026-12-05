'use client';
import Link from 'next/link';
import { Product, formatTk } from '@/data/products';
import { useCart } from '@/lib/cart';
import ProductImage from './ProductImage';
export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-amber-100 overflow-hidden flex flex-col hover:shadow-lg transition">
      <Link href={`/product/${p.slug}`} className="relative block">
        <ProductImage src={p.image} alt={p.name} className="w-full aspect-square object-cover" />
        {p.badge ? <span className="absolute top-2 left-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-full">{p.badge}</span> : null}
        {p.oldPrice ? <span className="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">-{Math.round((1 - p.price / p.oldPrice) * 100)}%</span> : null}
      </Link>
      <div className="p-3 flex flex-col gap-1 flex-1">
        <span className="text-xs text-green-800 font-semibold">{p.category} • {p.weight}</span>
        <Link href={`/product/${p.slug}`} className="font-bold text-stone-900 leading-snug">{p.name}</Link>
        <span className="text-xs text-stone-500">{p.en}</span>
        <span className="text-sm text-amber-600">★ {p.rating} <span className="text-stone-400">({p.reviews} রিভিউ)</span></span>
        <div className="flex items-baseline gap-2 mt-1"><span className="text-lg font-extrabold text-green-900">{formatTk(p.price)}</span>{p.oldPrice ? <span className="text-sm text-stone-400 line-through">{formatTk(p.oldPrice)}</span> : null}</div>
        <button onClick={() => add(p)} className="mt-2 w-full bg-green-900 hover:bg-green-800 text-white font-bold py-2.5 rounded-xl">কার্টে যোগ করুন</button>
      </div>
    </div>
  );
}
