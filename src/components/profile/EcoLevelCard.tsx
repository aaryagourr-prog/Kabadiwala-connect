import React from 'react';
import { Award, Zap, ChevronRight, Gift, Truck, Recycle, Laptop } from 'lucide-react';

interface EcoLevelCardProps {
  currentLevelTitle?: string;
  nextLevelTitle?: string;
  currentPoints?: number;
  nextLevelPoints?: number;
}

export const EcoLevelCard: React.FC<EcoLevelCardProps> = ({
  currentLevelTitle = 'ECO WARRIOR',
  nextLevelTitle = 'RECYCLING CHAMPION 🏆',
  currentPoints = 820,
  nextLevelPoints = 1000,
}) => {
  const percent = Math.min(100, Math.round((currentPoints / nextLevelPoints) * 100));

  const pointRules = [
    { icon: <Truck className="w-3.5 h-3.5 text-blue-600" />, label: 'Scrap Pickup', pts: '+10 pts' },
    { icon: <Recycle className="w-3.5 h-3.5 text-emerald-600" />, label: 'Responsible Recycling', pts: '+20 pts' },
    { icon: <Laptop className="w-3.5 h-3.5 text-purple-600" />, label: 'E-waste Recycling', pts: '+30 pts' },
    { icon: <Gift className="w-3.5 h-3.5 text-amber-600" />, label: 'Recycled Product Exchange', pts: '+15 pts' },
  ];

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-2xl border border-emerald-200">
            🌱
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider block">
              Tier & Progression
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              Your Eco Level
            </h2>
          </div>
        </div>

        <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-1.5 rounded-2xl font-extrabold text-sm flex items-center gap-1.5 self-start sm:self-auto">
          <Award className="w-4 h-4 text-emerald-600" />
          <span>{currentLevelTitle}</span>
        </div>
      </div>

      {/* Progress Bar & Numerical Target */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-slate-700">
            {currentPoints} / {nextLevelPoints} Eco Points
          </span>
          <span className="text-emerald-700 font-mono text-sm">{percent}%</span>
        </div>

        <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden p-0.5 border border-slate-200/60 shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 transition-all duration-700 shadow-sm"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
          <span>{nextLevelPoints - currentPoints} points needed to upgrade</span>
          <span className="font-semibold text-slate-700 flex items-center gap-1">
            Next: <strong className="text-emerald-800">{nextLevelTitle}</strong>
          </span>
        </div>
      </div>

      {/* Points Rules Explanation */}
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/60">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1">
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          How to Earn Eco Points
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {pointRules.map((rule, idx) => (
            <div
              key={idx}
              className="bg-white p-2.5 rounded-xl border border-slate-200/60 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5 mb-1">
                {rule.icon}
                <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                  {rule.label}
                </span>
              </div>
              <span className="text-xs font-extrabold text-emerald-700 font-mono">
                {rule.pts}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
