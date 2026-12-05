import Image from 'next/image';
import Link from 'next/link';
import { Banknote, Truck, RotateCcw, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#14532d] text-green-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="inline-block rounded-2xl bg-white p-2 shadow-lg">
            <Image src="/logo.svg" alt="Naturish Path" width={1721} height={388} className="h-12 w-auto" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-green-200">
            প্রকৃতির পথে বিশ্বস্ততার সাথে — খাঁটি ঘি, মধু, তেল, বাদাম ও মসলা সরাসরি বিশ্বস্ত উৎস থেকে আপনার ঘরে।
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><ShieldCheck size={14} /> ১০০% খাঁটি</span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><Banknote size={14} /> ক্যাশ অন ডেলিভারি</span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><Truck size={14} /> সারা দেশে ডেলিভারি</span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><RotateCcw size={14} /> সহজ রিটার্ন</span>
          </div>
        </div>
        <div>
          <h4 className="font-extrabold text-white">দ্রুত লিংক</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/shop" className="transition hover:text-white">দোকান</Link></li>
            <li><Link href="/track" className="transition hover:text-white">অর্ডার ট্র্যাক</Link></li>
            <li><Link href="/about" className="transition hover:text-white">আমাদের সম্পর্কে</Link></li>
            <li><Link href="/contact" className="transition hover:text-white">যোগাযোগ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-extrabold text-white">পেমেন্ট ও ডেলিভারি</h4>
          <p className="mt-3 text-sm leading-relaxed">
            ক্যাশ অন ডেলিভারি • bKash • Nagad<br />
            ঢাকায় ৳৬০, ঢাকার বাইরে ৳১২০<br />
            ৳২০০০+ অর্ডারে ফ্রি ডেলিভারি
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-green-300">
        © 2026 Naturish Path — ডেমো পণ্য ও দাম Ultimate Organic Life ও Ghorer Bazar থেকে নেওয়া।
      </div>
    </footer>
  );
}
