import React, { useState } from 'react';
import { TrendingUp, Target, Calendar, CheckCircle2, ChevronRight, Award } from 'lucide-react';

interface MonthlyImpactProps {
  totalKg: number;
  currentGoalKg: number;
  onUpdateGoal: (newGoal: number) => void;
}

export const MonthlyImpactCard: React.FC<MonthlyImpactProps> = ({
  totalKg,
  currentGoalKg,
  onUpdateGoal,
}) => {
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(currentGoalKg);

  const thisMonthKg = 18.5;
  const lastMonthKg = 12.0;
  const growthPercent = Math.round(((thisMonthKg - lastMonthKg) / lastMonthKg) * 100);

  const goalProgress = Math.min(100, Math.round((totalKg / currentGoalKg) * 100));
  const remainingKg = Math.max(0, currentGoalKg - totalKg);

  // Clean, mobile-friendly monthly bar visualization
  const monthlyData = [
    { month: 'Apr', kg: 8.5, active: false },
    { month: 'May', kg: 10.2, active: false },
    { month: 'Jun', kg: 14.0, active: false },
    { month: 'Jul', kg: 15.5, active: false },
    { month: 'Aug', kg: 12.0, active: false },
    { month: 'Sep', kg: 18.5, active: true },
  ];

  const maxKg = Math.max(...monthlyData.map((d) => d.kg));

  const goalPresets = [
    { title: '🌱 Recycle 100 kg this year', kg: 100, desc: 'Balanced household target' },
    { title: '🏆 Become a Recycling Champion (150 kg)', kg: 150, desc: 'High impact zero-waste champion' },
    { title: '♻️ Zero-Waste Household (250 kg)', kg: 250, desc: 'Apartment & community collection' },
    { title: '💻 E-waste & Specialty Goal (50 kg)', kg: 50, desc: 'High environmental hazard avoidance' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* 1. Monthly Impact Dashboard */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold">
                📊
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-black text-slate-900 font-['Outfit'] tracking-tight">
                  Monthly Impact
                </h2>
                <p className="text-xs text-slate-500">Recycling momentum over time</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <TrendingUp className="w-3.5 h-3.5" />
              +{growthPercent}% ↑
            </span>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-500 block">This Month</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-xl font-black text-emerald-700 font-['Outfit']">
                  {thisMonthKg}
                </span>
                <span className="text-xs font-bold text-slate-600">kg</span>
              </div>
              <span className="text-[10px] text-emerald-700 font-semibold">Active Cycle</span>
            </div>

            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-500 block">Last Month</span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="text-xl font-black text-slate-800 font-['Outfit']">
                  {lastMonthKg}
                </span>
                <span className="text-xs font-bold text-slate-600">kg</span>
              </div>
              <span className="text-[10px] text-slate-400">August 2026</span>
            </div>
          </div>

          {/* Clean Monthly Bar Visual */}
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              6-Month Trend
            </div>
            <div className="flex items-end justify-between gap-2 h-24 pt-2">
              {monthlyData.map((d) => {
                const heightPct = Math.round((d.kg / maxKg) * 100);
                return (
                  <div key={d.month} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10px] font-bold font-mono text-slate-600">
                      {d.kg}k
                    </span>
                    <div className="w-full bg-slate-100 rounded-lg overflow-hidden h-16 flex items-end">
                      <div
                        className={`w-full rounded-lg transition-all duration-500 ${
                          d.active
                            ? 'bg-gradient-to-t from-emerald-600 to-teal-400 shadow-xs'
                            : 'bg-slate-300 hover:bg-slate-400'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className={`text-[10px] font-bold ${d.active ? 'text-emerald-700' : 'text-slate-400'}`}>
                      {d.month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Annual Eco Goal Personalization Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold">
                🎯
              </span>
              <div>
                <h2 className="text-base sm:text-lg font-black text-slate-900 font-['Outfit'] tracking-tight">
                  Annual Eco Goal
                </h2>
                <p className="text-xs text-slate-500">Personal recycling target</p>
              </div>
            </div>

            <button
              onClick={() => setShowGoalModal(true)}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded-xl transition border border-emerald-200"
            >
              Change Goal
            </button>
          </div>

          {/* Goal Progress Visual */}
          <div className="bg-emerald-50/60 rounded-2xl p-4 border border-emerald-100 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                Target: {currentGoalKg} kg this year
              </span>
              <span className="text-xs font-black text-emerald-800 font-mono">
                {totalKg.toFixed(1)} / {currentGoalKg} kg
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 rounded-full bg-slate-200/80 overflow-hidden mb-2">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-700"
                style={{ width: `${goalProgress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs font-semibold text-emerald-900">
              <span>{goalProgress}% accomplished</span>
              <span className="text-emerald-700">{remainingKg.toFixed(1)} kg to go! 🚀</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            “Setting milestones keeps households committed to diverting everyday recyclables into the organized value chain.”
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium">Next badge unlocked at:</span>
          <span className="font-extrabold text-amber-700 flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            100 kg (Recycling Champion)
          </span>
        </div>
      </div>

      {/* Change Goal Dialog */}
      {showGoalModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-slate-200 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-600" />
                Select Your Annual Eco Goal
              </h3>
            </div>

            <div className="space-y-2.5">
              {goalPresets.map((preset) => (
                <div
                  key={preset.kg}
                  onClick={() => setSelectedPreset(preset.kg)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    selectedPreset === preset.kg
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div>
                    <h4 className="text-xs font-extrabold text-slate-900">{preset.title}</h4>
                    <p className="text-[11px] text-slate-500">{preset.desc}</p>
                  </div>
                  {selectedPreset === preset.kg && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setShowGoalModal(false)}
                className="flex-1 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onUpdateGoal(selectedPreset);
                  setShowGoalModal(false);
                }}
                className="flex-1 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition"
              >
                Save Goal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
