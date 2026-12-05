import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

export type TileTone = 'green' | 'amber' | 'honey' | 'teal' | 'rose' | 'lime';

const tones: Record<TileTone, string> = {
  green: 'from-[#58b11f] via-[#2e9e4f] to-[#14532d]',
  amber: 'from-[#fbbf24] via-[#f59e0b] to-[#d97706]',
  honey: 'from-[#fde68a] via-[#fbbf24] to-[#b45309]',
  teal: 'from-[#5eead4] via-[#14b8a6] to-[#0f766e]',
  rose: 'from-[#fda4af] via-[#f43f5e] to-[#be123c]',
  lime: 'from-[#bef264] via-[#84cc16] to-[#3f6212]',
};

/**
 * Modern "3D" icon tile: gradient body, soft inner highlight on top,
 * deep soft shadow below — reads as a raised glossy tile.
 */
export default function IconTile({ icon: Icon, tone = 'green', size = 'md', children }: { icon: LucideIcon; tone?: TileTone; size?: 'sm' | 'md' | 'lg'; children?: ReactNode }) {
  const box = size === 'sm' ? 'h-10 w-10 rounded-xl' : size === 'lg' ? 'h-16 w-16 rounded-3xl' : 'h-12 w-12 rounded-2xl';
  const ic = size === 'sm' ? 20 : size === 'lg' ? 30 : 24;
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center bg-gradient-to-br ${tones[tone]} ${box} shadow-[0_10px_20px_-6px_rgba(20,83,45,0.45),inset_0_2px_0_rgba(255,255,255,0.45),inset_0_-3px_6px_rgba(0,0,0,0.18)] transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105`}>
      <Icon size={ic} strokeWidth={2.2} className="text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]" />
      {children}
    </span>
  );
}
