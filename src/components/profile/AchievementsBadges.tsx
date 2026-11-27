import React, { useState } from 'react';
import { Achievement } from '../../types';
import { Trophy, Lock, CheckCircle2, Sparkles, X, Share2 } from 'lucide-react';

interface AchievementsBadgesProps {
  totalKg: number;
  pickupsCount: number;
}

export const AchievementsBadges: React.FC<AchievementsBadgesProps> = ({
  totalKg,
  pickupsCount,
}) => {
  const [selectedBadge, setSelectedBadge] = useState<Achievement | null>(null);

  const achievementsList: Achievement[] = [
    {
      id: 'ach-1',
      title: 'First Recycler',
      description: 'Completed your very first doorstep scrap recycling activity.',
      icon: '♻️',
      unlocked: pickupsCount >= 1,
      unlockedDate: '12 Aug 2026',
    },
    {
      id: 'ach-2',
      title: 'Eco Starter',
      description: 'Recycled 10 kg of household recyclable scrap.',
      icon: '🌱',
      unlocked: totalKg >= 10,
      unlockedDate: '20 Aug 2026',
      progress: { current: Math.min(10, totalKg), target: 10, unit: 'kg' },
    },
    {
      id: 'ach-3',
      title: 'Streak Master',
      description: 'Maintained an active 7-day sustainable recycling streak.',
      icon: '🔥',
      unlocked: true,
      unlockedDate: '28 Aug 2026',
    },
    {
      id: 'ach-4',
      title: 'Green Warrior',
      description: 'Diverted over 50 kg of scrap material from toxic dumping grounds.',
      icon: '💚',
      unlocked: totalKg >= 50,
      unlockedDate: '08 Sep 2026',
      progress: { current: Math.min(50, totalKg), target: 50, unit: 'kg' },
    },
    {
      id: 'ach-5',
      title: 'E-Waste Hero',
      description: 'Safely handed over hazardous e-waste for certified processing.',
      icon: '💻',
      unlocked: true,
      unlockedDate: '04 Sep 2026',
    },
    {
      id: 'ach-6',
      title: 'Recycling Champion',
      description: 'Reach the elite milestone of 100 kg total scrap recycled.',
      icon: '🏆',
      unlocked: totalKg >= 100,
      progress: { current: totalKg, target: 100, unit: 'kg' },
    },
    {
      id: 'ach-7',
      title: 'Planet Protector',
      description: 'Divert over 250 kg of waste and prevent 50 kg of CO₂ emissions.',
      icon: '🌍',
      unlocked: totalKg >= 250,
      progress: { current: totalKg, target: 250, unit: 'kg' },
    },
  ];

  const unlockedCount = achievementsList.filter((a) => a.unlocked).length;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-lg border border-amber-200">
            <Trophy className="w-5 h-5 text-amber-500" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 font-['Outfit'] tracking-tight">
              My Achievements
            </h2>
            <p className="text-xs text-slate-500">
              Badges earned through circular recycling milestones
            </p>
          </div>
        </div>

        <span className="text-xs font-bold text-amber-900 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          {unlockedCount} / {achievementsList.length} Unlocked
        </span>
      </div>

      {/* Grid of Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {achievementsList.map((badge) => (
          <button
            key={badge.id}
            onClick={() => setSelectedBadge(badge)}
            className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between group ${
              badge.unlocked
                ? 'bg-gradient-to-b from-white to-amber-50/40 border-amber-200 hover:border-amber-400 hover:shadow-md'
                : 'bg-slate-50/80 border-slate-200 opacity-60 hover:opacity-80'
            }`}
          >
            {/* Top icon and status indicator */}
            <div className="flex items-start justify-between mb-2.5">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-transform group-hover:scale-110 ${
                  badge.unlocked
                    ? 'bg-amber-100/80 shadow-xs ring-2 ring-amber-300/60'
                    : 'bg-slate-200 grayscale'
                }`}
              >
                {badge.icon}
              </div>

              {badge.unlocked ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              )}
            </div>

            {/* Title & Desc */}
            <div>
              <h3 className="font-extrabold text-xs text-slate-900 group-hover:text-amber-800 transition">
                {badge.title}
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-tight">
                {badge.description}
              </p>

              {/* Progress indicator if locked and has progress */}
              {!badge.unlocked && badge.progress && (
                <div className="mt-2.5">
                  <div className="flex justify-between text-[10px] text-slate-400 font-semibold mb-1">
                    <span>Progress</span>
                    <span>{badge.progress.current.toFixed(1)}/{badge.progress.target} {badge.progress.unit}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{
                        width: `${Math.min(100, (badge.progress.current / badge.progress.target) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Badge Modal Inspection & Celebration */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-slate-200 shadow-xl space-y-4 text-center animate-in fade-in zoom-in-95 duration-150 relative overflow-hidden">
            {selectedBadge.unlocked && (
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-300/40 rounded-full blur-2xl pointer-events-none" />
            )}

            <button
              onClick={() => setSelectedBadge(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pt-2">
              <div
                className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center text-4xl shadow-md ${
                  selectedBadge.unlocked
                    ? 'bg-amber-100 ring-4 ring-amber-300/80 animate-bounce'
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {selectedBadge.icon}
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full mb-1">
                {selectedBadge.unlocked ? '✨ Badge Unlocked' : '🔒 Locked Achievement'}
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 font-['Outfit']">
                {selectedBadge.title}
              </h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {selectedBadge.description}
              </p>

              {selectedBadge.unlockedDate && (
                <p className="text-[11px] text-emerald-700 font-semibold mt-2">
                  Unlocked on {selectedBadge.unlockedDate}
                </p>
              )}
            </div>

            <div className="pt-2 flex items-center gap-2">
              {selectedBadge.unlocked && (
                <button
                  onClick={() => {
                    alert(`Badge "${selectedBadge.title}" ready to share on Instagram/WhatsApp!`);
                  }}
                  className="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl text-xs font-bold hover:brightness-105 transition flex items-center justify-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Badge</span>
                </button>
              )}
              <button
                onClick={() => setSelectedBadge(null)}
                className="flex-1 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
