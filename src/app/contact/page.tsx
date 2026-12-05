import { Phone, Mail, Truck, Clock } from 'lucide-react';
import IconTile from '@/components/IconTile';
import Reveal from '@/components/Reveal';

const ROWS = [
  { icon: Phone, tone: 'green' as const, label: 'ফোন / WhatsApp', value: 'অর্ডারের পর কনফার্মেশন কলে জানানো হবে' },
  { icon: Mail, tone: 'amber' as const, label: 'ইমেইল', value: 'support@naturishpath.com (ডেমো)' },
  { icon: Truck, tone: 'teal' as const, label: 'ডেলিভারি', value: 'সারা দেশে — ঢাকায় ৳৬০, ঢাকার বাইরে ৳১২০' },
  { icon: Clock, tone: 'rose' as const, label: 'সময়', value: 'প্রতিদিন সকাল ৯টা — রাত ৯টা' },
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Reveal>
        <h1 className="text-3xl font-extrabold text-[#14532d]">যোগাযোগ</h1>
        <p className="mt-2 text-stone-600">অর্ডার বা যেকোনো জিজ্ঞাসার জন্য আমাদের সাথে যোগাযোগ করুন।</p>
        <div className="mt-6 space-y-3">
          {ROWS.map((r, i) => (
            <Reveal key={r.label} delay={i * 70}>
              <div className="flex items-center gap-4 rounded-3xl border border-[#fde68a]/60 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <IconTile icon={r.icon} tone={r.tone} />
                <div>
                  <div className="text-sm font-bold text-stone-500">{r.label}</div>
                  <div className="font-semibold text-stone-800">{r.value}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-sm text-stone-500">দ্রষ্টব্য: এটি ডেমো সাইট — আসল ফোন নম্বর ও ঠিকানা পরে বসানো হবে।</p>
      </Reveal>
    </div>
  );
}
