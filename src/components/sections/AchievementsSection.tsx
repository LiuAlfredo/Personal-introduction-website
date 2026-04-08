'use client';

import { BentoCard } from '../BentoCard';

export function AchievementsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <BentoCard className="flex flex-col items-center justify-center py-12">
        <span className="text-5xl md:text-6xl font-black pb-2 bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-emerald-500">
          10W+
        </span>
        <span className="text-slate-500 text-sm font-bold uppercase tracking-[0.2em] mt-2">
          Lines of Code
        </span>
      </BentoCard>

      <BentoCard delay={0.15} className="flex flex-col items-center justify-center py-12">
        <span className="text-5xl md:text-6xl font-black pb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-500">
          99+
        </span>
        <span className="text-slate-500 text-sm font-bold uppercase tracking-[0.2em] mt-2">
          GitHub Stars
        </span>
      </BentoCard>
    </div>
  );
}
