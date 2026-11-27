import React, { useState } from 'react';
import { 
  Globe2, 
  Trees, 
  Droplets, 
  Wind, 
  Recycle, 
  Info, 
  X,
  Sparkles
} from 'lucide-react';

interface EnvironmentalImpactProps {
  totalKg: number;
  treesSaved: number;
  waterSavedLiters: number;
  co2SavedKg: number;
}

export const EnvironmentalImpactCard: React.FC<EnvironmentalImpactProps> = ({
  totalKg,
  treesSaved,
  waterSavedLiters,
  co2SavedKg,
}) => {
  const [showInfoModal, setShowInfoModal] = useState(false);

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs relative overflow-hidden">
      {/* Header with Title and Info Tooltip */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-lg border border-emerald-100">
            🌍
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              My Environmental Impact
            </h2>
            <p className="text-xs font-medium text-slate-500 flex items-center gap-1">
              Estimated Environmental Impact
              <button 
                onClick={() => setShowInfoModal(true)}
                className="text-slate-400 hover:text-slate-600 transition"
                title="How we calculate this?"
              >
                <Info className="w-3.5 h-3.5 text-emerald-600" />
              </button>
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          🌱 Verified Positive
        </span>
      </div>

      {/* 4 Impact Circular / Visual Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Metric 1: Waste Diverted */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100/90 flex flex-col justify-between group hover:bg-emerald-50 transition">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <Recycle className="w-5 h-5" />
            </span>
            {/* Mini visual circular gauge representation */}
            <div className="w-9 h-9 rounded-full border-3 border-emerald-500 border-t-emerald-200 flex items-center justify-center text-[10px] font-bold text-emerald-800">
              100%
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                {totalKg.toFixed(1)}
              </span>
              <span className="text-xs font-bold text-slate-600">kg</span>
            </div>
            <p className="text-xs font-semibold text-slate-700 mt-1 leading-tight">
              Waste Diverted
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">from open dumping & landfills</p>
          </div>
        </div>

        {/* Metric 2: Tree-equivalent */}
        <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100/90 flex flex-col justify-between group hover:bg-teal-50 transition">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-teal-100 text-teal-700">
              <Trees className="w-5 h-5" />
            </span>
            <div className="w-9 h-9 rounded-full border-3 border-teal-500 border-r-teal-200 flex items-center justify-center text-[10px] font-bold text-teal-800">
              {treesSaved}🌳
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                {treesSaved}
              </span>
              <span className="text-xs font-bold text-slate-600">Trees</span>
            </div>
            <p className="text-xs font-semibold text-slate-700 mt-1 leading-tight">
              Tree-equivalent
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">timber preserved from pulp</p>
          </div>
        </div>

        {/* Metric 3: Water Saved */}
        <div className="p-4 rounded-2xl bg-cyan-50/70 border border-cyan-100/90 flex flex-col justify-between group hover:bg-cyan-50 transition">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-cyan-100 text-cyan-700">
              <Droplets className="w-5 h-5" />
            </span>
            <div className="w-9 h-9 rounded-full border-3 border-cyan-500 border-b-cyan-200 flex items-center justify-center text-[10px] font-bold text-cyan-800">
              H₂O
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                {waterSavedLiters.toLocaleString()}
              </span>
              <span className="text-xs font-bold text-slate-600">L</span>
            </div>
            <p className="text-xs font-semibold text-slate-700 mt-1 leading-tight">
              Water Saved
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">manufacturing water offset</p>
          </div>
        </div>

        {/* Metric 4: CO2 Reduction */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100/90 flex flex-col justify-between group hover:bg-emerald-50 transition">
          <div className="flex items-center justify-between mb-3">
            <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <Wind className="w-5 h-5" />
            </span>
            <div className="w-9 h-9 rounded-full border-3 border-emerald-600 border-l-emerald-200 flex items-center justify-center text-[10px] font-bold text-emerald-800">
              CO₂
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                {co2SavedKg.toFixed(1)}
              </span>
              <span className="text-xs font-bold text-slate-600">kg</span>
            </div>
            <p className="text-xs font-semibold text-slate-700 mt-1 leading-tight">
              CO₂ Reduction
            </p>
            <p className="text-[10px] text-slate-500 mt-0.5">greenhouse emissions avoided</p>
          </div>
        </div>
      </div>

      {/* Info Dialog */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-slate-900">How Impact Is Calculated</h3>
              </div>
              <button 
                onClick={() => setShowInfoModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>Estimated Environmental Impact:</strong> Values are mathematically estimated using lifecycle assessment (LCA) standards for municipal recyclable waste:
              </p>
              <ul className="space-y-1.5 list-disc pl-4 text-slate-700">
                <li><strong>Paper & Cardboard:</strong> 1 ton saves ~17 trees, 26,500 L of water, and avoids ~1.5 tons CO₂ equivalent.</li>
                <li><strong>Plastics (HDPE/PET):</strong> Diverting plastics reduces petroleum consumption and saves ~1.8 kg CO₂ per kg.</li>
                <li><strong>Metals (Aluminium/Steel):</strong> Recycling aluminium saves up to 95% of the energy required for virgin extraction.</li>
                <li><strong>E-Waste:</strong> Prevents heavy metals (lead, mercury) from leaching into groundwater while recovering precious metals.</li>
              </ul>
              <p className="text-[11px] text-slate-400 italic pt-1">
                Note: In this SIH college-level prototype, metrics update automatically as scrap is collected and verified.
              </p>
            </div>

            <button
              onClick={() => setShowInfoModal(false)}
              className="w-full py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
