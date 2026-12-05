'use client';
import { useMemo, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import ProductCard from '@/components/ProductCard';
function ShopInner() {
  const sp = useSearchParams();
  const [cat, setCat] = useState(sp.get('cat') || 'সব');
  const [q, setQ] = useState(sp.get('q') || '');
  const [sort, setSort] = useState('popular');
  const list = useMemo(() => {
    let l = PRODUCTS.filter(p => (cat === 'সব' || p.category === cat) && (p.name.includes(q) || p.en.toLowerCase().includes(q.toLowerCase())));
    if (sort === 'low') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'high') l = [...l].sort((a, b) => b.price - a.price);
    if (sort === 'rating') l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [cat, q, sort]);
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-extrabold text-green-900">দোকান</h1>
      <p className="text-stone-500 mt-1">{list.length}টি পণ্য</p>
      <div className="flex flex-col md:flex-row gap-3 mt-4">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="পণ্য খুঁজুন — যেমন: মধু, ঘি…" className="flex-1 border rounded-xl px-4 py-3 bg-white" />
        <select value={sort} onChange={e => setSort(e.target.value)} className="border rounded-xl px-4 py-3 bg-white"><option value="popular">জনপ্রিয়</option><option value="low">দাম: কম থেকে বেশি</option><option value="high">দাম: বেশি থেকে কম</option><option value="rating">রেটিং</option></select>
      </div>
      <div className="flex gap-2 flex-wrap mt-4">
        {['সব', ...CATEGORIES].map(c => <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full font-bold text-sm ${cat === c ? 'bg-green-900 text-white' : 'bg-white border'}`}>{c}</button>)}
      </div>
      {list.length === 0 ? <p className="mt-8 text-stone-500">কোনো পণ্য পাওয়া যায়নি। অন্য কিছু লিখে দেখুন।</p> : <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 xl:gap-4 mt-6">{list.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}</div>}
    </div>
  );
}
export default function Shop() { return <Suspense><ShopInner /></Suspense>; }
