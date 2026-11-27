import React from 'react';
import { Truck, Scale, IndianRupee, Sparkles, TrendingUp } from 'lucide-react';

interface EcoImpactStatsProps {
  pickupsCount: number;
  totalKg: number;
  totalEarned: number;
  co2SavedKg: number;
}

export const EcoImpactStats: React.FC<EcoImpactStatsProps> = ({
  pickupsCount,
  totalKg,
  totalEarned,
  co2SavedKg,
}) => {
  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-xs">
      {/* Instagram-style Stat Counters Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
        {/* 1. Scrap Pickups */}
        <div className="p-3 text-center flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              {pickupsCount}
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
            Scrap Pickups
          </span>
          <span className="text-[10px] text-emerald-600 font-medium mt-0.5 flex items-center gap-0.5">
            <Truck className="w-2.5 h-2.5" /> 100% Doorstep Verified
          </span>
        </div>

        {/* 2. Scrap Recycled */}
        <div className="p-3 text-center flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black text-emerald-600 font-['Outfit'] tracking-tight">
              {totalKg.toFixed(1)}
            </span>
            <span className="text-xs font-bold text-slate-600">kg</span>
          </div>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
            Scrap Recycled
          </span>
          <span className="text-[10px] text-emerald-600 font-medium mt-0.5 flex items-center gap-0.5">
            <Scale className="w-2.5 h-2.5" /> Diverted from Landfill
          </span>
        </div>

        {/* 3. Earned */}
        <div className="p-3 text-center flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              ₹{totalEarned.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
            Earned
          </span>
          <span className="text-[10px] text-emerald-600 font-medium mt-0.5 flex items-center gap-0.5">
            <IndianRupee className="w-2.5 h-2.5" /> Instant Payouts
          </span>
        </div>

        {/* 4. CO2 Impact */}
        <div className="p-3 text-center flex flex-col items-center justify-center">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl sm:text-3xl font-black text-teal-600 font-['Outfit'] tracking-tight">
              🌱 {co2SavedKg.toFixed(1)}
            </span>
            <span className="text-xs font-bold text-slate-600">kg</span>
          </div>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">
            CO₂ Reduction
          </span>
          <span className="text-[10px] text-teal-700 font-medium mt-0.5 flex items-center gap-0.5">
            <TrendingUp className="w-2.5 h-2.5" /> Climate Impact
          </span>
        </div>
      </div>
    </div>
  );
};
