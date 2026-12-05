import Link from 'next/link';
import { PRODUCTS, CATEGORIES, formatTk } from '@/data/products';
import ProductCard from '@/components/ProductCard';
export default function Home() {
  const best = PRODUCTS.filter(p => p.badge === 'Best Selling').slice(0, 8);
  const newest = PRODUCTS.filter(p => p.badge === 'New').concat(PRODUCTS.slice(0, 4)).slice(0, 4);
  const combo = PRODUCTS.find(p => p.slug === 'honey-combo-4')!;
  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 pt-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-green-900 text-white rounded-3xl p-6 md:p-10 relative overflow-hidden">
            <span className="bg-amber-500 text-green-950 text-xs font-bold px-3 py-1 rounded-full">১০০% খাঁটি • অর্গানিক</span>
            <h1 className="text-3xl md:text-5xl font-extrabold mt-4 leading-tight">খাঁটি খাবার,<br/>সুস্থ জীবন।</h1>
            <p className="mt-3 text-green-100 max-w-md">দেশি ঘি, খাঁটি মধু, সরিষার তেল, বাদাম — সরাসরি উৎস থেকে আপনার ঘরে।</p>
            <div className="mt-6 flex gap-3"><Link href="/shop" className="bg-amber-500 text-green-950 font-bold px-6 py-3 rounded-full">এখনই কিনুন →</Link><Link href="/shop?cat=মধু" className="bg-white/10 border border-white/30 font-bold px-6 py-3 rounded-full">মধু দেখুন</Link></div>
            <p className="mt-4 text-xs text-green-200">ঢাকায় ডেলিভারি ৳৬০ • ঢাকার বাইরে ৳১২০ • ৳২০০০+ অর্ডারে ফ্রি ডেলিভারি</p>
          </div>
          <div className="grid grid-rows-2 gap-4">
            <Link href="/shop?cat=ঘি" className="bg-amber-400 rounded-3xl p-5 text-green-950"><div className="text-3xl">🧈</div><div className="font-extrabold text-lg mt-1">দেশি ঘি</div><div className="text-sm">১ কেজি মাত্র {formatTk(1940)} থেকে</div></Link>
            <Link href="/product/honey-combo-4" className="bg-white border border-amber-200 rounded-3xl p-5"><div className="text-3xl">🍯</div><div className="font-extrabold text-lg mt-1 text-green-900">হানি কম্বো প্যাক</div><div className="text-sm text-stone-600">৪ ধরনের মধু — {formatTk(combo.price)}</div></Link>
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 mt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          {[['✓ খাঁটি পণ্য','ল্যাব-যাচাইকৃত মান'],['💵 ক্যাশ অন ডেলিভারি','পণ্য পেয়ে টাকা দিন'],['🚚 সারা দেশে ডেলিভারি','ঢাকা ও ঢাকার বাইরে'],['↩️ সহজ রিটার্ন','ত্রুটিপূর্ণ পণ্যে বদল']].map(([t, s]) => (
            <div key={t} className="bg-white rounded-2xl border border-amber-100 p-4"><div className="font-bold text-green-900">{t}</div><div className="text-xs text-stone-500 mt-1">{s}</div></div>
          ))}
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 mt-10">
        <h2 className="text-2xl font-extrabold text-green-900">ক্যাটাগরি</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          {CATEGORIES.map(c => <Link key={c} href={`/shop?cat=${encodeURIComponent(c)}`} className="bg-white rounded-2xl border border-amber-100 p-5 font-bold text-green-900 hover:bg-green-50">{c} <span className="block text-xs font-normal text-stone-500 mt-1">{PRODUCTS.filter(p => p.category === c).length}টি পণ্য</span></Link>)}
          <Link href="/shop" className="bg-green-900 text-white rounded-2xl p-5 font-bold">সব পণ্য দেখুন →</Link>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 mt-10">
        <div className="flex items-end justify-between"><h2 className="text-2xl font-extrabold text-green-900">বেস্ট সেলার</h2><Link href="/shop" className="text-amber-600 font-bold text-sm">সব দেখুন →</Link></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">{best.map(p => <ProductCard key={p.slug} p={p} />)}</div>
      </section>
      <section className="max-w-6xl mx-auto px-4 mt-10">
        <div className="bg-gradient-to-r from-amber-400 to-amber-500 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1"><h2 className="text-2xl font-extrabold text-green-950">হানি কম্বো প্যাক — ৪ ধরনের মধু একসাথে</h2><p className="text-green-900 mt-2">কালোজিরা, সুন্দরবন, লিচু ও মিশ্র ফুলের মধু। পরিবারের জন্য সেরা অফার।</p><p className="text-2xl font-extrabold text-green-950 mt-3">{formatTk(combo.price)} <span className="text-base line-through opacity-60">{formatTk(combo.oldPrice || 2000)}</span></p></div>
          <Link href="/product/honey-combo-4" className="bg-green-900 text-white font-bold px-8 py-3 rounded-full shrink-0">অর্ডার করুন</Link>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 mt-10">
        <h2 className="text-2xl font-extrabold text-green-900">নতুন পণ্য</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">{newest.map(p => <ProductCard key={p.slug} p={p} />)}</div>
      </section>
      <section className="max-w-6xl mx-auto px-4 mt-10">
        <div className="bg-white rounded-3xl border border-amber-100 p-6">
          <h2 className="text-xl font-extrabold text-green-900">কাস্টমাররা যা বলেন</h2>
          <div className="grid md:grid-cols-3 gap-4 mt-4 text-sm">
            <blockquote className="bg-amber-50 rounded-2xl p-4">“ঘি-টা একদম খাঁটি, গন্ধেই বোঝা যায়।” — রহিমা, ঢাকা ★★★★★</blockquote>
            <blockquote className="bg-amber-50 rounded-2xl p-4">“মধুটা আসল, বাচ্চারা খুব পছন্দ করেছে।” — করিম, চট্টগ্রাম ★★★★★</blockquote>
            <blockquote className="bg-amber-50 rounded-2xl p-4">“ডেলিভারি দ্রুত, প্যাকেজিংও ভালো।” — নাসরিন, সিলেট ★★★★☆</blockquote>
          </div>
        </div>
      </section>
    </div>
  );
}
