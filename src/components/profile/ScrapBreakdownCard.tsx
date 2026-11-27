import React from 'react';
import { ScrapCategory } from '../../types';

interface ScrapBreakdownProps {
  categoryTotals: Record<ScrapCategory, number>;
  totalKg: number;
}

const CATEGORY_META: Record<ScrapCategory, { icon: string; color: string; barBg: string; textBadge: string }> = {
  Paper: {
    icon: '📄',
    color: 'bg-amber-500',
    barBg: 'bg-amber-100',
    textBadge: 'text-amber-800 bg-amber-50 border-amber-200',
  },
  Plastic: {
    icon: '🧴',
    color: 'bg-blue-500',
    barBg: 'bg-blue-100',
    textBadge: 'text-blue-800 bg-blue-50 border-blue-200',
  },
  Metal: {
    icon: '🔩',
    color: 'bg-slate-600',
    barBg: 'bg-slate-200',
    textBadge: 'text-slate-800 bg-slate-100 border-slate-300',
  },
  Glass: {
    icon: '🍾',
    color: 'bg-emerald-500',
    barBg: 'bg-emerald-100',
    textBadge: 'text-emerald-800 bg-emerald-50 border-emerald-200',
  },
  'E-waste': {
    icon: '💻',
    color: 'bg-purple-600',
    barBg: 'bg-purple-100',
    textBadge: 'text-purple-800 bg-purple-50 border-purple-200',
  },
  Other: {
    icon: '📦',
    color: 'bg-teal-500',
    barBg: 'bg-teal-100',
    textBadge: 'text-teal-800 bg-teal-50 border-teal-200',
  },
};

export const ScrapBreakdownCard: React.FC<ScrapBreakdownProps> = ({
  categoryTotals,
  totalKg,
}) => {
  const safeTotal = totalKg > 0 ? totalKg : 1;

  const categories: ScrapCategory[] = ['Paper', 'Plastic', 'Metal', 'Glass', 'E-waste', 'Other'];

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">♻️</span>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              My Recycling Contribution
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Breakdown of collected and recycled materials by category
          </p>
        </div>

        <div className="text-left sm:text-right">
          <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">Total Volume</span>
          <span className="text-base font-extrabold text-emerald-700 font-['Outfit']">
            {totalKg.toFixed(1)} kg Collected
          </span>
        </div>
      </div>

      {/* Multi-segmented distribution ribbon */}
      <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden flex mb-6 shadow-inner">
        {categories.map((cat) => {
          const qty = categoryTotals[cat] || 0;
          const pct = (qty / safeTotal) * 100;
          if (pct === 0) return null;
          return (
            <div
              key={cat}
              style={{ width: `${pct}%` }}
              className={`${CATEGORY_META[cat].color} transition-all duration-500 relative group`}
              title={`${cat}: ${qty.toFixed(1)} kg (${pct.toFixed(0)}%)`}
            />
          );
        })}
      </div>

      {/* Clean horizontal bar chart & rows */}
      <div className="space-y-3.5">
        {categories.map((cat) => {
          const qty = categoryTotals[cat] || 0;
          const pct = Math.round((qty / safeTotal) * 100);
          const meta = CATEGORY_META[cat];

          return (
            <div key={cat} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <span className="text-base">{meta.icon}</span>
                  <span>{cat}</span>
                </div>
                <div className="flex items-center gap-2 font-semibold">
                  <span className="text-slate-900 font-extrabold">{qty.toFixed(1)} kg</span>
                  <span className="text-slate-400 text-[11px] w-8 text-right font-mono">{pct}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${meta.color} transition-all duration-700`}
                  style={{ width: `${Math.max(2, pct)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
