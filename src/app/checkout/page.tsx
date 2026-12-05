'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart, saveOrder } from '@/lib/cart';
import { DELIVERY_DHAKA, DELIVERY_OUTSIDE, FREE_DELIVERY_MIN, formatTk } from '@/data/products';
export default function Checkout() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [name, setName] = useState(''); const [mobile, setMobile] = useState(''); const [address, setAddress] = useState('');
  const [area, setArea] = useState<'dhaka' | 'outside'>('dhaka');
  const [payment, setPayment] = useState('cod'); const [txn, setTxn] = useState('');
  const [err, setErr] = useState('');
  const delivery = total >= FREE_DELIVERY_MIN ? 0 : (area === 'dhaka' ? DELIVERY_DHAKA : DELIVERY_OUTSIDE);
  const grand = total + delivery;
  if (items.length === 0) return <div className="max-w-6xl mx-auto px-4 py-16 text-center"><h1 className="text-2xl font-extrabold text-green-900">কার্ট খালি</h1><p className="text-stone-500 mt-2">চেকআউটের আগে কার্টে পণ্য যোগ করুন।</p></div>;
  const submit = () => {
    if (!name.trim()) return setErr('আপনার নাম লিখুন।');
    if (!/^01[3-9]\d{8}$/.test(mobile.trim())) return setErr('সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX, ১১ সংখ্যা)।');
    if (!address.trim()) return setErr('সম্পূর্ণ ঠিকানা লিখুন।');
    if (payment !== 'cod' && !txn.trim()) return setErr('bKash / Nagad-এ টাকা পাঠিয়ে Transaction ID লিখুন।');
    const id = 'NP-' + Date.now().toString().slice(-8);
    saveOrder({ id, name, mobile, address, area: area === 'dhaka' ? 'ঢাকা' : 'ঢাকার বাইরে', payment: payment === 'cod' ? 'ক্যাশ অন ডেলিভারি' : payment === 'bkash' ? 'bKash' : 'Nagad', txn: txn || undefined, items, subtotal: total, delivery, total: grand, date: new Date().toLocaleString('bn-BD'), status: 'অর্ডার গ্রহণ করা হয়েছে' });
    clear(); router.push('/success?id=' + id);
  };
  const input = 'w-full border rounded-xl px-4 py-3 bg-white';
  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-extrabold text-green-900">চেকআউট</h1>
      <div className="grid md:grid-cols-3 gap-6 mt-6">
        <div className="md:col-span-2 bg-white rounded-2xl border p-5 space-y-4">
          <div><label className="font-bold text-sm">আপনার নাম *</label><input value={name} onChange={e => setName(e.target.value)} className={input} placeholder="যেমন: শামীম আহমদ" /></div>
          <div><label className="font-bold text-sm">মোবাইল নম্বর *</label><input value={mobile} onChange={e => setMobile(e.target.value)} className={input} placeholder="01XXXXXXXXX" inputMode="tel" /><p className="text-xs text-stone-500 mt-1">অর্ডার কনফার্ম করতে এই নম্বরে কল করা হবে।</p></div>
          <div><label className="font-bold text-sm">সম্পূর্ণ ঠিকানা *</label><textarea value={address} onChange={e => setAddress(e.target.value)} className={input} placeholder="বাসা/হোল্ডিং, রোড, এলাকা, থানা" /></div>
          <div><label className="font-bold text-sm">ডেলিভারি এলাকা *</label><div className="flex gap-3 mt-1">
            <button onClick={() => setArea('dhaka')} className={`flex-1 border rounded-xl py-3 font-bold ${area === 'dhaka' ? 'bg-green-900 text-white' : 'bg-white'}`}>ঢাকার ভেতরে — ৳৬০</button>
            <button onClick={() => setArea('outside')} className={`flex-1 border rounded-xl py-3 font-bold ${area === 'outside' ? 'bg-green-900 text-white' : 'bg-white'}`}>ঢাকার বাইরে — ৳১২০</button></div></div>
          <div><label className="font-bold text-sm">পেমেন্ট মাধ্যম *</label><div className="space-y-2 mt-2">
            <label className="flex gap-2 border rounded-xl p-3 cursor-pointer"><input type="radio" checked={payment === 'cod'} onChange={() => setPayment('cod')} /><span><b>ক্যাশ অন ডেলিভারি</b><span className="block text-xs text-stone-500">পণ্য হাতে পেয়ে টাকা দিন — সবচেয়ে সহজ</span></span></label>
            <label className="flex gap-2 border rounded-xl p-3 cursor-pointer"><input type="radio" checked={payment === 'bkash'} onChange={() => setPayment('bkash')} /><span><b>bKash (ম্যানুয়াল Send Money)</b><span className="block text-xs text-stone-500">bKash নম্বরটি পরে বসানো হবে — অর্ডারের পর ফোনে কনফার্ম করা হবে।</span></span></label>
            <label className="flex gap-2 border rounded-xl p-3 cursor-pointer"><input type="radio" checked={payment === 'nagad'} onChange={() => setPayment('nagad')} /><span><b>Nagad (ম্যানুয়াল Send Money)</b><span className="block text-xs text-stone-500">Nagad নম্বরটি পরে বসানো হবে — অর্ডারের পর ফোনে কনফার্ম করা হবে।</span></span></label>
          </div></div>
          {payment !== 'cod' ? <div><label className="font-bold text-sm">Transaction ID *</label><input value={txn} onChange={e => setTxn(e.target.value)} className={input} placeholder="যেমন: 9HX7K2…" /><p className="text-xs text-stone-500 mt-1">টাকা পাঠানোর পর এখানে Transaction ID লিখুন। নম্বর না থাকলে অর্ডার করার পর ফোনে জানিয়ে দেওয়া হবে।</p></div> : null}
          {err ? <p className="text-red-600 font-bold text-sm">{err}</p> : null}
          <button onClick={submit} className="w-full bg-amber-500 text-green-950 font-extrabold py-4 rounded-xl text-lg">অর্ডার কনফার্ম করুন — {formatTk(grand)}</button>
          <p className="text-xs text-stone-500 text-center">SSLCommerz বা অনলাইন গেটওয়ে নেই — পেমেন্ট ম্যানুয়ালি কনফার্ম করা হয়।</p>
        </div>
        <div className="bg-white rounded-2xl border p-5 h-fit">
          <h2 className="font-extrabold text-green-900">অর্ডার সারাংশ</h2>
          {items.map(({ product: p, qty }) => <div key={p.slug} className="flex justify-between text-sm mt-2"><span>{p.name} × {qty}</span><span>{formatTk(p.price * qty)}</span></div>)}
          <hr className="my-3" />
          <div className="flex justify-between text-sm"><span>সাবটোটাল</span><span>{formatTk(total)}</span></div>
          <div className="flex justify-between text-sm mt-1"><span>ডেলিভারি ({area === 'dhaka' ? 'ঢাকা' : 'ঢাকার বাইরে'})</span><span>{delivery === 0 ? 'ফ্রি' : formatTk(delivery)}</span></div>
          <div className="flex justify-between font-extrabold text-green-900 text-lg mt-2"><span>মোট</span><span>{formatTk(grand)}</span></div>
        </div>
      </div>
    </div>
  );
}
