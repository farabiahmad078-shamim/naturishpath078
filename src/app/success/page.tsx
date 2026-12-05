'use client';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
function Inner() {
  const sp = useSearchParams();
  const id = sp.get('id') || '';
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#58b11f] to-[#14532d] text-white shadow-[0_16px_32px_-8px_rgba(20,83,45,0.5)]"><CheckCircle2 size={44} /></div>
      <h1 className="text-3xl font-extrabold text-green-900 mt-4">অর্ডার সফল হয়েছে!</h1>
      <p className="text-stone-600 mt-2">শীঘ্রই ফোনে কনফার্ম করা হবে। আপনার অর্ডার আইডি:</p>
      <div className="bg-white border rounded-2xl py-4 mt-4 font-extrabold text-2xl text-green-900">{id}</div>
      <p className="text-sm text-stone-500 mt-3">এই আইডি দিয়ে <Link href="/track" className="text-amber-600 font-bold">অর্ডার ট্র্যাক</Link> করতে পারবেন।</p>
      <div className="flex gap-3 justify-center mt-6"><Link href="/shop" className="bg-green-900 text-white font-bold px-6 py-3 rounded-full">আরও কিনুন</Link><Link href="/track" className="border border-green-900 text-green-900 font-bold px-6 py-3 rounded-full">অর্ডার ট্র্যাক করুন</Link></div>
    </div>
  );
}
export default function Success() { return <Suspense><Inner /></Suspense>; }
