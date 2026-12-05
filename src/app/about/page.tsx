import Image from 'next/image';
import { Check } from 'lucide-react';
import Reveal from '@/components/Reveal';

const PROMISES = [
  '১০০% খাঁটি ও প্রাকৃতিক পণ্য',
  'ক্যাশ অন ডেলিভারি — পণ্য পেয়ে টাকা দিন',
  'সারা দেশে হোম ডেলিভারি',
  'ত্রুটিপূর্ণ পণ্যে সহজ বদল',
];

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Reveal>
        <div className="rounded-[2rem] border border-[#fde68a]/60 bg-white p-6 text-center shadow-sm sm:p-8">
          <Image src="/logo.svg" alt="Naturish Path" width={1721} height={388} className="mx-auto h-16 w-auto sm:h-20" />
          <p className="mt-3 text-sm font-semibold text-[#58b11f]">প্রকৃতির পথে বিশ্বস্ততার সাথে</p>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <h1 className="mt-8 text-3xl font-extrabold text-[#14532d]">আমাদের সম্পর্কে</h1>
        <p className="mt-4 leading-relaxed text-stone-700">Naturish Path একটি অর্গানিক ফুড স্টোর। আমরা বিশ্বাস করি, খাঁটি খাবারই সুস্থ জীবনের ভিত্তি। আমাদের ঘি, মধু, তেল, বাদাম ও মসলা সরাসরি বিশ্বস্ত উৎস থেকে সংগ্রহ করা হয় — কোনো ভেজাল নয়, কোনো আপস নয়।</p>
        <p className="mt-3 leading-relaxed text-stone-700">আমাদের অনুপ্রেরণা Ultimate Organic Life ও Ghorer Bazar — তাদের মতোই আমরা খাঁটি পণ্য, সৎ দাম আর দ্রুত ডেলিভারিতে বিশ্বাসী।</p>
        <h2 className="mt-8 text-xl font-extrabold text-[#14532d]">আমাদের প্রতিশ্রুতি</h2>
        <ul className="mt-3 space-y-2">
          {PROMISES.map((p) => (
            <li key={p} className="flex items-center gap-2.5 rounded-2xl border border-[#fde68a]/60 bg-white px-4 py-3 font-semibold text-stone-700 shadow-sm">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#58b11f] to-[#14532d] text-white"><Check size={15} /></span>
              {p}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
