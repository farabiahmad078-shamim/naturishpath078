'use client';
import { useState } from 'react';
import Image from 'next/image';
export default function ProductImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [err, setErr] = useState(false);
  if (err) return <div className={"flex items-center justify-center bg-gradient-to-br from-green-100 to-amber-100 text-green-900 font-bold text-2xl " + (className || '')}>{alt.slice(0, 2)}</div>;
  return <Image src={src} alt={alt} width={900} height={900} onError={() => setErr(true)} className={className} />;
}
