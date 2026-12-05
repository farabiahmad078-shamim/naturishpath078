'use client';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { getOrders, Order } from '@/lib/cart';
import { formatTk } from '@/data/products';
export default function Track() {
  const [id, setId] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [msg, setMsg] = useState('');
  const search = () => {
    const o = getOrders().find(x => x.id.toLowerCase() === id.trim().toLowerCase());
    if (o) { setOrder(o); setMsg(''); } else { setOrder(null); setMsg('এই আইডিতে কোনো অর্ডার পাওয়া যায়নি (এই ব্রাউজারে করা অর্ডারই দেখা যাবে — ডেমো)।'); }
  };
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-green-900">অর্ডার ট্র্যাক করুন</h1>
      <p className="text-stone-500 mt-1">অর্ডার আইডি লিখুন (যেমন: NP-12345678)</p>
      <div className="flex gap-2 mt-4"><input value={id} onChange={e => setId(e.target.value)} className="flex-1 border rounded-xl px-4 py-3 bg-white" placeholder="NP-…" /><button onClick={search} className="bg-green-900 text-white font-bold px-6 rounded-xl">খুঁজুন</button></div>
      {msg ? <p className="text-red-600 font-bold text-sm mt-3">{msg}</p> : null}
      {order ? (
        <div className="bg-white rounded-2xl border p-5 mt-6">
          <div className="flex justify-between"><span className="font-extrabold text-green-900">{order.id}</span><span className="bg-green-100 text-green-900 text-xs font-bold px-3 py-1 rounded-full">{order.status}</span></div>
          <p className="text-sm text-stone-500 mt-1">{order.date} • {order.name} • {order.area}</p>
          <div className="mt-4 space-y-1 text-sm">{order.items.map(({ product: p, qty }) => <div key={p.slug} className="flex justify-between"><span>{p.name} × {qty}</span><span>{formatTk(p.price * qty)}</span></div>)}</div>
          <hr className="my-3" />
          <div className="flex justify-between font-extrabold"><span>মোট</span><span>{formatTk(order.total)}</span></div>
          <div className="mt-4 flex gap-2 text-xs font-bold"><span className="flex items-center gap-1 bg-green-900 text-white px-3 py-1.5 rounded-full"><Check size={13} /> গ্রহণ করা হয়েছে</span><span className="bg-amber-100 px-3 py-1.5 rounded-full">প্যাকিং</span><span className="bg-stone-100 px-3 py-1.5 rounded-full">ডেলিভারি</span></div>
        </div>
      ) : null}
    </div>
  );
}
