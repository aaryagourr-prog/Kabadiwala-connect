import React from 'react';
import { User } from '../../types';
import { 
  Sparkles, 
  Edit3, 
  Share2, 
  MapPin, 
  ShieldCheck, 
  Award,
  Target,
  CheckCircle2
} from 'lucide-react';

interface ProfileHeaderProps {
  user: User;
  onEditProfile: () => void;
  onShareImpact: () => void;
  onChangeGoal: () => void;
  ecoTitle: string;
  ecoGoalKg: number;
  totalKg: number;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  user,
  onEditProfile,
  onShareImpact,
  onChangeGoal,
  ecoTitle,
  ecoGoalKg,
  totalKg,
}) => {
  const username = user.username || `@${user.name.toLowerCase().replace(/\s+/g, '_')}_recycles`;
  const bio = user.bio || 'Making my waste count ♻️ | Student & Zero-waste enthusiast';
  const goalProgressPercent = Math.min(100, Math.round((totalKg / ecoGoalKg) * 100));

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-xs relative overflow-hidden">
      {/* Background soft ambient eco glow */}
      <div className="absolute -top-16 -right-16 w-56 h-56 bg-gradient-to-br from-emerald-100/60 to-teal-50/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 relative z-10">
        {/* Instagram-style Avatar with Story Ring */}
        <div className="relative group shrink-0">
          <div className="p-1 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-400 to-amber-400 shadow-md shadow-emerald-600/20">
            <div className="p-0.5 bg-white rounded-full">
              <img
                src={user.profilePhoto}
                alt={user.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          {/* Verified Eco Badge */}
          <div 
            title="Verified Recycler"
            className="absolute bottom-1 right-1 bg-emerald-600 text-white p-1.5 rounded-full ring-2 ring-white shadow-sm flex items-center justify-center"
          >
            <CheckCircle2 className="w-4 h-4" />
          </div>

          <button
            onClick={onEditProfile}
            className="absolute inset-0 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-semibold backdrop-blur-xs"
          >
            Change Photo
          </button>
        </div>

        {/* Profile Details */}
        <div className="flex-1 text-center sm:text-left space-y-3 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit'] tracking-tight">
                  {user.name}
                </h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  {ecoTitle}
                </span>
              </div>
              <p className="text-sm font-semibold text-emerald-700 mt-0.5">
                {username}
              </p>
            </div>

            {/* Top Action Buttons (Instagram Profile Style) */}
            <div className="flex items-center justify-center sm:justify-end gap-2">
              <button
                onClick={onEditProfile}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition active:scale-95"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>

              <button
                onClick={onShareImpact}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-xs transition active:scale-95"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Impact</span>
              </button>
            </div>
          </div>

          {/* Editable Bio */}
          <div className="text-sm text-slate-600 max-w-xl leading-relaxed">
            <p className="italic font-medium text-slate-700">“{bio}”</p>
          </div>

          {/* Address & Quick metadata pill */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-xs text-slate-500">
            <div className="flex items-center gap-1 truncate max-w-xs">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{user.address || 'Laxmangarh, Rajasthan'}</span>
            </div>

            <span className="hidden sm:inline text-slate-300">•</span>

            {/* Annual Eco Goal Pill */}
            <button
              onClick={onChangeGoal}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold transition"
            >
              <Target className="w-3 h-3 text-emerald-600" />
              <span>Goal: {totalKg.toFixed(1)} / {ecoGoalKg} kg ({goalProgressPercent}%)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
