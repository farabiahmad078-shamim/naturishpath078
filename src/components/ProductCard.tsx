'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Star, Check } from 'lucide-react';
import { Product, formatTk } from '@/data/products';
import { useCart } from '@/lib/cart';
import ProductImage from './ProductImage';
import Reveal from './Reveal';

export default function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const save = p.oldPrice ? p.oldPrice - p.price : 0;

  const onAdd = () => {
    add(p);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <Reveal delay={(index % 5) * 70} className="h-full">
      <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#fde68a]/60 bg-white shadow-[0_2px_12px_-4px_rgba(20,83,45,0.15)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_36px_-12px_rgba(20,83,45,0.35)]">
        <Link href={`/product/${p.slug}`} className="relative block overflow-hidden">
          <ProductImage
            src={p.image}
            alt={p.name}
            className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          {p.badge ? (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#d97706] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-md">
              {p.badge}
            </span>
          ) : null}
          {p.oldPrice ? (
            <span className="absolute right-2.5 top-2.5 rounded-full bg-[#dc2626] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-md">
              -{Math.round((1 - p.price / p.oldPrice) * 100)}%
            </span>
          ) : null}
        </Link>
        <div className="flex flex-1 flex-col gap-1 p-3.5">
          <span className="text-xs font-bold text-[#2e9e4f]">{p.category} • {p.weight}</span>
          <Link href={`/product/${p.slug}`} className="font-extrabold leading-snug text-stone-900 transition hover:text-[#14532d]">
            {p.name}
          </Link>
          <span className="text-xs text-stone-500">{p.en}</span>
          <span className="flex items-center gap-1 text-sm font-bold text-amber-600">
            <Star size={14} className="fill-amber-500 text-amber-500" /> {p.rating}
            <span className="font-normal text-stone-400">({p.reviews} রিভিউ)</span>
          </span>
          <div className="mt-1 flex flex-wrap items-baseline gap-2">
            <span className="text-lg font-extrabold text-[#14532d]">{formatTk(p.price)}</span>
            {p.oldPrice ? <span className="text-sm text-stone-400 line-through">{formatTk(p.oldPrice)}</span> : null}
            {save > 0 ? <span className="rounded-full bg-[#dcfce7] px-2 py-0.5 text-[11px] font-extrabold text-[#15803d]">Save ৳{save.toLocaleString('en-US')}</span> : null}
          </div>
          <button
            onClick={onAdd}
            className={`mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 font-bold text-white shadow-md transition-all duration-300 active:scale-95 ${
              added
                ? 'bg-gradient-to-br from-[#58b11f] to-[#14532d]'
                : 'bg-gradient-to-br from-[#14532d] to-[#166534] hover:-translate-y-0.5 hover:shadow-lg'
            }`}
          >
            {added ? <><Check size={17} /> যোগ হয়েছে</> : <><ShoppingCart size={17} /> কার্টে যোগ করুন</>}
          </button>
        </div>
      </div>
    </Reveal>
  );
}
