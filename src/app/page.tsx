import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight, ShieldCheck, Banknote, Truck, RotateCcw,
  Milk, Hexagon, Droplets, Nut, Flame, Wheat, Leaf,
  Star, BadgePercent, ShoppingCart,
} from 'lucide-react';
import { PRODUCTS, CATEGORIES, formatTk } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import IconTile, { type TileTone } from '@/components/IconTile';
import ProductImage from '@/components/ProductImage';

const CATEGORY_META: Record<string, { icon: typeof Milk; tone: TileTone }> = {
  'ঘি': { icon: Milk, tone: 'amber' },
  'মধু': { icon: Hexagon, tone: 'honey' },
  'তেল': { icon: Droplets, tone: 'teal' },
  'বাদাম ও বীজ': { icon: Nut, tone: 'rose' },
  'মসলা': { icon: Flame, tone: 'amber' },
  'চাল-আটা': { icon: Wheat, tone: 'lime' },
  'সাপ্লিমেন্ট': { icon: Leaf, tone: 'green' },
};

const TRUST = [
  { icon: ShieldCheck, tone: 'green' as TileTone, title: '১০০% খাঁটি পণ্য', sub: 'ল্যাব-যাচাইকৃত মান' },
  { icon: Banknote, tone: 'amber' as TileTone, title: 'ক্যাশ অন ডেলিভারি', sub: 'পণ্য পেয়ে টাকা দিন' },
  { icon: Truck, tone: 'teal' as TileTone, title: 'সারা দেশে ডেলিভারি', sub: 'ঢাকা ও ঢাকার বাইরে' },
  { icon: RotateCcw, tone: 'rose' as TileTone, title: 'সহজ রিটার্ন', sub: 'ত্রুটিপূর্ণ পণ্যে বদল' },
];

function SectionHead({ title, sub, href }: { title: string; sub?: string; href?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-extrabold text-[#14532d] md:text-3xl">{title}</h2>
        {sub ? <p className="mt-1 text-sm text-stone-500">{sub}</p> : null}
      </div>
      {href ? (
        <Link href={href} className="flex shrink-0 items-center gap-1 rounded-full bg-[#dcfce7] px-4 py-2 text-sm font-bold text-[#14532d] transition hover:bg-[#bbf7d0]">
          সব দেখুন <ArrowRight size={15} />
        </Link>
      ) : null}
    </div>
  );
}

export default function Home() {
  const best = PRODUCTS.filter((p) => p.badge === 'Best Selling').slice(0, 10);
  const newest = PRODUCTS.filter((p) => p.badge === 'New').concat(PRODUCTS.slice(0, 4)).slice(0, 4);
  const combo = PRODUCTS.find((p) => p.slug === 'honey-combo-4')!;
  const deals = ['honey-combo-4', 'honey-nuts-800g', 'mustard-oil-5l', 'patali-gur-2kg']
    .map((s) => PRODUCTS.find((p) => p.slug === s)!)
    .filter(Boolean);
  const daily = [...PRODUCTS].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 4);

  return (
    <div>
      {/* ---------- Hero: big banner + 2 mini banners (Ghorer Bazar style) ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-5 md:pt-7">
        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#14532d] via-[#166534] to-[#052e16] p-6 text-white shadow-[0_24px_48px_-16px_rgba(20,83,45,0.55)] md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#58b11f]/30 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#f59e0b]/25 blur-3xl" />
              <div className="relative grid items-center gap-6 md:grid-cols-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
                    <Leaf size={13} /> ১০০% খাঁটি • অর্গানিক
                  </span>
                  <h1 className="mt-4 text-4xl font-extrabold leading-[1.15] md:text-5xl">
                    খাঁটি খাবার,<br />
                    <span className="bg-gradient-to-r from-[#bef264] to-[#fbbf24] bg-clip-text text-transparent">সুস্থ জীবন।</span>
                  </h1>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-green-100 md:text-base">
                    প্রকৃতির পথে বিশ্বস্ততার সাথে — দেশি ঘি, খাঁটি মধু, সরিষার তেল, বাদাম সরাসরি উৎস থেকে আপনার ঘরে।
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/shop" className="flex items-center gap-2 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#d97706] px-6 py-3 font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:scale-95">
                      এখনই কিনুন <ArrowRight size={17} />
                    </Link>
                    <Link href="/shop?cat=মধু" className="rounded-full border border-white/40 bg-white/10 px-6 py-3 font-bold backdrop-blur transition hover:bg-white/20">
                      মধু দেখুন
                    </Link>
                  </div>
                  <p className="mt-4 text-xs font-semibold text-green-200">
                    ঢাকায় ডেলিভারি ৳৬০ • ঢাকার বাইরে ৳১২০ • ৳২০০০+ অর্ডারে ফ্রি ডেলিভারি
                  </p>
                </div>
                <div className="relative hidden md:block">
                  <div className="hero-float overflow-hidden rounded-[1.75rem] border-4 border-white/20 shadow-2xl">
                    <ProductImage src={combo.image} alt="হানি কম্বো প্যাক" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white px-4 py-3 text-[#14532d] shadow-xl">
                    <div className="text-[11px] font-bold text-stone-500">হানি কম্বো প্যাক</div>
                    <div className="text-lg font-extrabold">{formatTk(combo.price)} <span className="text-sm font-normal text-stone-400 line-through">{formatTk(combo.oldPrice || 2000)}</span></div>
                  </div>
                  <div className="soft-pulse absolute -top-3 -right-2 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#d97706] px-3.5 py-1.5 text-xs font-extrabold text-white shadow-lg">
                    Save ৳৫০
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Mini banners */}
          <div className="grid grid-rows-2 gap-4">
            <Reveal delay={120}>
              <Link href="/shop?cat=ঘি" className="group flex h-full items-center gap-4 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#fbbf24] via-[#f59e0b] to-[#d97706] p-5 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl">
                <IconTile icon={Milk} tone="amber" size="lg" />
                <span>
                  <span className="block text-xl font-extrabold">দেশি ঘি</span>
                  <span className="mt-0.5 block text-sm font-semibold text-white/85">১ কেজি মাত্র {formatTk(1940)} থেকে</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-extrabold underline-offset-4 group-hover:underline">কিনুন <ArrowRight size={15} /></span>
                </span>
              </Link>
            </Reveal>
            <Reveal delay={200}>
              <Link href="/product/honey-combo-4" className="group flex h-full items-center gap-4 overflow-hidden rounded-[1.75rem] border border-[#fde68a] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <IconTile icon={Hexagon} tone="honey" size="lg" />
                <span>
                  <span className="block text-xl font-extrabold text-[#14532d]">হানি কম্বো প্যাক</span>
                  <span className="mt-0.5 block text-sm text-stone-600">৪ ধরনের মধু — {formatTk(combo.price)}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-extrabold text-[#d97706] underline-offset-4 group-hover:underline">অর্ডার করুন <ArrowRight size={15} /></span>
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Trust badges with 3D gradient tiles ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {TRUST.map((t, i) => (
            <Reveal key={t.title} delay={i * 80}>
              <div className="flex h-full items-center gap-3 rounded-3xl border border-[#fde68a]/60 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <IconTile icon={t.icon} tone={t.tone} />
                <div>
                  <div className="font-extrabold text-[#14532d]">{t.title}</div>
                  <div className="text-xs text-stone-500">{t.sub}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Shop By Categories (UOL style) ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <Reveal><SectionHead title="Shop By Categories" sub="আপনার পছন্দের ক্যাটাগরি থেকে বেছে নিন" href="/shop" /></Reveal>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => {
            const first = PRODUCTS.find((p) => p.category === c)!;
            const meta = CATEGORY_META[c] || { icon: Leaf, tone: 'green' as TileTone };
            const CatIcon = meta.icon;
            return (
              <Reveal key={c} delay={(i % 4) * 70}>
                <Link href={`/shop?cat=${encodeURIComponent(c)}`} className="group relative block overflow-hidden rounded-3xl shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-32 overflow-hidden sm:h-36">
                    <Image src={first.image} alt={c} width={600} height={400} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#052e16]/85 via-[#14532d]/35 to-transparent" />
                    <span className="absolute left-3 top-3"><IconTile icon={CatIcon} tone={meta.tone} size="sm" /></span>
                    <span className="absolute bottom-3 left-3 right-3">
                      <span className="block text-lg font-extrabold text-white">{c}</span>
                      <span className="text-xs font-semibold text-green-100">{PRODUCTS.filter((p) => p.category === c).length}টি পণ্য • এখনই দেখুন</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={210}>
            <Link href="/shop" className="group flex h-32 flex-col items-start justify-end overflow-hidden rounded-3xl bg-gradient-to-br from-[#58b11f] to-[#14532d] p-4 text-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:h-36">
              <span className="text-lg font-extrabold">সব পণ্য দেখুন</span>
              <span className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-green-100">২৪টি পণ্য <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Top Selling Products (Ghorer Bazar style) ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <Reveal><SectionHead title="Top Selling Products" sub="সবচেয়ে বেশি বিক্রি হওয়া খাঁটি পণ্যগুলো" href="/shop" /></Reveal>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-4">
          {best.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
        </div>
      </section>

      {/* ---------- Exclusive Combo Deals ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <Reveal><SectionHead title="Exclusive Combo Deals" sub="কম্বো কিনলেই বাড়তি ছাড়" href="/product/honey-combo-4" /></Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((p, i) => {
            const savePct = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
            return (
              <Reveal key={p.slug} delay={i * 80} className="h-full">
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#f59e0b]/40 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <Link href={`/product/${p.slug}`} className="relative block overflow-hidden">
                    <ProductImage src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#d97706] px-3 py-1 text-xs font-extrabold text-white shadow-md">
                      <BadgePercent size={14} /> Save {savePct}%
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <Link href={`/product/${p.slug}`} className="font-extrabold leading-snug text-[#14532d] transition hover:text-[#2e9e4f]">{p.name}</Link>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-[#14532d]">{formatTk(p.price)}</span>
                      {p.oldPrice ? <span className="text-sm text-stone-400 line-through">{formatTk(p.oldPrice)}</span> : null}
                    </div>
                    <Link href={`/product/${p.slug}`} className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#14532d] py-2.5 font-bold text-white transition hover:bg-[#166534] active:scale-95">
                      বিস্তারিত দেখুন <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------- Daily Best Sells (UOL style) ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#052e16] via-[#14532d] to-[#166534] p-6 text-white shadow-[0_24px_48px_-16px_rgba(20,83,45,0.55)] md:p-8">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold md:text-3xl">Daily Best Sells</h2>
                <p className="mt-1 text-sm text-green-200">আজকের সবচেয়ে জনপ্রিয় পণ্য — স্টক শেষ হওয়ার আগেই অর্ডার করুন</p>
              </div>
              <Link href="/shop" className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-extrabold text-[#14532d] transition hover:-translate-y-0.5 hover:shadow-lg">
                Shop Now <ArrowRight size={16} />
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {daily.map((p) => (
                <Link key={p.slug} href={`/product/${p.slug}`} className="group flex items-center gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur transition hover:bg-white/20">
                  <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Image src={p.image} alt={p.name} width={128} height={128} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-extrabold">{p.name}</span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs font-bold text-amber-300"><Star size={12} className="fill-amber-300" /> {p.rating} ({p.reviews})</span>
                    <span className="mt-0.5 block font-extrabold text-[#fde68a]">{formatTk(p.price)}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- New products ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <Reveal><SectionHead title="নতুন পণ্য" sub="সদ্য যোগ হওয়া খাঁটি সংগ্রহ" href="/shop" /></Reveal>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-4">
          {newest.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <Reveal><SectionHead title="কাস্টমাররা যা বলেন" /></Reveal>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            { q: 'ঘি-টা একদম খাঁটি, গন্ধেই বোঝা যায়।', n: 'রহিমা', c: 'ঢাকা', s: 5 },
            { q: 'মধুটা আসল, বাচ্চারা খুব পছন্দ করেছে।', n: 'করিম', c: 'চট্টগ্রাম', s: 5 },
            { q: 'ডেলিভারি দ্রুত, প্যাকেজিংও ভালো।', n: 'নাসরিন', c: 'সিলেট', s: 4 },
          ].map((t, i) => (
            <Reveal key={t.n} delay={i * 90}>
              <blockquote className="h-full rounded-3xl border border-[#fde68a]/60 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={16} className={s < t.s ? 'fill-amber-500 text-amber-500' : 'fill-stone-200 text-stone-200'} />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-stone-700">“{t.q}”</p>
                <footer className="mt-4 text-sm font-extrabold text-[#14532d]">— {t.n}, {t.c}</footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Brand strip ---------- */}
      <section className="mx-auto max-w-7xl px-4 pt-12">
        <Reveal>
          <div className="flex flex-col items-center gap-4 rounded-[2rem] border border-[#fde68a]/60 bg-white p-8 text-center shadow-sm">
            <Image src="/logo.svg" alt="Naturish Path" width={1721} height={388} className="h-14 w-auto sm:h-16" />
            <p className="max-w-lg text-sm leading-relaxed text-stone-600">
              Naturish Path — প্রকৃতির পথে বিশ্বস্ততার সাথে। খাঁটি পণ্য, সৎ দাম আর দ্রুত ডেলিভারি — এটাই আমাদের প্রতিশ্রুতি।
            </p>
            <Link href="/shop" className="flex items-center gap-2 rounded-full bg-gradient-to-br from-[#58b11f] to-[#14532d] px-7 py-3 font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
              <ShoppingCart size={17} /> কেনাকাটা শুরু করুন
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
