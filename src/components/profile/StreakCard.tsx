import React from 'react';
import { Flame, Check, Calendar, Trophy, Zap } from 'lucide-react';

interface StreakCardProps {
  currentStreakDays: number;
  longestStreakDays: number;
  totalActivitiesCount: number;
}

export const StreakCard: React.FC<StreakCardProps> = ({
  currentStreakDays = 12,
  longestStreakDays = 21,
  totalActivitiesCount = 32,
}) => {
  // Weekly recycling activity checklist (Mon to Sun)
  const weekDays = [
    { day: 'Mon', completed: true, label: 'Paper recycled' },
    { day: 'Tue', completed: true, label: 'Plastic sorted' },
    { day: 'Wed', completed: true, label: 'Pickup completed' },
    { day: 'Thu', completed: true, label: 'Metal collected' },
    { day: 'Fri', completed: true, label: 'E-waste handed over' },
    { day: 'Sat', completed: true, label: 'Upcycled product received' },
    { day: 'Sun', completed: false, label: 'Schedule upcoming pickup' },
  ];

  return (
    <div className="bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-emerald-500/10 rounded-3xl p-5 sm:p-7 border border-orange-200/80 shadow-xs relative overflow-hidden">
      {/* Soft flame glow in corner */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-orange-300/30 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center font-bold text-2xl shadow-md shadow-orange-500/20 animate-pulse">
            🔥
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit'] tracking-tight">
                Recycling Streak
              </h2>
              <span className="text-[11px] font-bold text-orange-800 bg-orange-100 px-2 py-0.5 rounded-full border border-orange-300">
                ACTIVE
              </span>
            </div>
            <p className="text-xs font-medium text-slate-600 mt-0.5">
              Meaningful recycling & pickup commitments
            </p>
          </div>
        </div>

        {/* Current Big Streak Badge */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-white/90 backdrop-blur-xs px-4 py-2 rounded-2xl border border-orange-200 shadow-xs">
          <Flame className="w-6 h-6 text-orange-500 fill-orange-500 animate-bounce" />
          <div>
            <span className="text-xl sm:text-2xl font-black text-orange-600 font-['Outfit'] leading-none block">
              {currentStreakDays} DAYS
            </span>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Current Streak 🔥
            </span>
          </div>
        </div>
      </div>

      <p className="text-xs font-semibold text-slate-700 mb-5 relative z-10">
        “Keep going! You're building a cleaner future.”
      </p>

      {/* Week Calendar-Style Day Streak Checklist */}
      <div className="bg-white/80 backdrop-blur-xs rounded-2xl p-4 border border-orange-100 mb-4 relative z-10">
        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center justify-between">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-orange-500" />
            Weekly Activity Log
          </span>
          <span className="text-emerald-700 font-bold">6 / 7 Days Active</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center">
          {weekDays.map((item) => (
            <div
              key={item.day}
              className={`p-2 rounded-xl flex flex-col items-center justify-center transition border ${
                item.completed
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-slate-50 border-slate-200 text-slate-400'
              }`}
              title={item.label}
            >
              <span className="text-[11px] font-bold">{item.day}</span>
              <div
                className={`w-6 h-6 mt-1 rounded-full flex items-center justify-center text-xs font-bold ${
                  item.completed
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-200 text-slate-400'
                }`}
              >
                {item.completed ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : '○'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Streak Secondary Stats */}
      <div className="grid grid-cols-2 gap-3 relative z-10">
        <div className="bg-white/90 p-3 rounded-2xl border border-orange-100 flex items-center gap-3">
          <div className="p-2 rounded-xl bg-amber-50 text-amber-600">
            <Trophy className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Longest Streak</span>
            <span className="text-sm font-extrabold text-slate-900 font-['Outfit']">
              {longestStreakDays} Days
            </span>
          </div>
        </div>

        <div className="bg-white/90 p-3 rounded-2xl border border-orange-100 flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Total Activities</span>
            <span className="text-sm font-extrabold text-slate-900 font-['Outfit']">
              {totalActivitiesCount} Pickups & Recycles
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
