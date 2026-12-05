import Link from 'next/link';
export default function Footer() {
  return (
    <footer className="bg-green-950 text-green-100 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div><h3 className="text-xl font-extrabold text-white">Naturishpath</h3><p className="text-sm mt-2">খাঁটি অর্গানিক খাবার — ঘি, মধু, তেল, বাদাম ও মসলা। সারা দেশে হোম ডেলিভারি।</p></div>
        <div><h4 className="font-bold text-white">দ্রুত লিংক</h4><ul className="text-sm mt-2 space-y-1"><li><Link href="/shop">দোকান</Link></li><li><Link href="/track">অর্ডার ট্র্যাক</Link></li><li><Link href="/about">আমাদের সম্পর্কে</Link></li><li><Link href="/contact">যোগাযোগ</Link></li></ul></div>
        <div><h4 className="font-bold text-white">পেমেন্ট ও ডেলিভারি</h4><p className="text-sm mt-2">ক্যাশ অন ডেলিভারি • bKash • Nagad<br/>ঢাকায় ৳৬০, ঢাকার বাইরে ৳১২০<br/>৳২০০০+ অর্ডারে ফ্রি ডেলিভারি</p></div>
      </div>
      <div className="text-center text-xs py-4 border-t border-green-800">© 2026 Naturishpath — ডেমো পণ্য ও দাম Ultimate Organic Life ও Ghorer Bazar থেকে নেওয়া।</div>
    </footer>
  );
}
