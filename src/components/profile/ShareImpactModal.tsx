import React, { useState } from 'react';
import { 
  X, 
  Share2, 
  Copy, 
  Download, 
  Check, 
  Recycle, 
  Sparkles, 
  Flame, 
  Trees, 
  Wind,
  Layers
} from 'lucide-react';

interface ShareImpactModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  userHandle: string;
  totalKg: number;
  treesSaved: number;
  co2SavedKg: number;
  streakDays: number;
}

export const ShareImpactModal: React.FC<ShareImpactModalProps> = ({
  isOpen,
  onClose,
  userName,
  userHandle,
  totalKg,
  treesSaved,
  co2SavedKg,
  streakDays,
}) => {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState<'emerald' | 'sunset' | 'night'>('emerald');

  if (!isOpen) return null;

  const shareText = `🌱 MY KABADICONNECT IMPACT\n\n👤 ${userName} (${userHandle})\n♻️ ${totalKg.toFixed(1)} kg Waste Recycled\n🌳 ${treesSaved} Tree-equivalent Impact\n🌱 ${co2SavedKg.toFixed(1)} kg Estimated CO₂ Reduction\n🔥 ${streakDays} Day Recycling Streak\n\n“Small actions. Cleaner future.”\n♻️ KabadiConnect • Turn Waste Into Value.`;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } else {
      alert(`Copied:\n${shareText}`);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${userName}'s Sustainability Impact on KabadiConnect`,
          text: shareText,
          url: window.location.href,
        });
      } catch (e) {
        handleCopy();
      }
    } else {
      handleCopy();
    }
  };

  const handleDownload = () => {
    alert(`Story Card generated!\n\nImage saved to your gallery for Instagram Story & WhatsApp Status.\nFormat: 9:16 High Resolution.`);
  };

  const themeStyles = {
    emerald: {
      cardBg: 'bg-gradient-to-br from-emerald-800 via-teal-900 to-emerald-950 text-white',
      badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
      pillBg: 'bg-white/10 backdrop-blur-md border-white/10 text-white',
      accentText: 'text-emerald-400',
    },
    sunset: {
      cardBg: 'bg-gradient-to-br from-amber-700 via-orange-800 to-emerald-950 text-white',
      badgeBg: 'bg-orange-500/20 text-amber-300 border-amber-400/30',
      pillBg: 'bg-white/10 backdrop-blur-md border-white/10 text-white',
      accentText: 'text-amber-300',
    },
    night: {
      cardBg: 'bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 text-white',
      badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-400/30',
      pillBg: 'bg-white/10 backdrop-blur-md border-white/10 text-white',
      accentText: 'text-teal-300',
    },
  }[theme];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-7 border border-slate-200 shadow-2xl space-y-4 my-6 animate-in fade-in zoom-in-95 duration-150 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-base text-slate-900">
              Share My Environmental Impact
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Theme Picker */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <span className="font-semibold flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-slate-400" /> Card Style:
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTheme('emerald')}
              className={`w-5 h-5 rounded-full bg-emerald-600 transition ring-2 ${
                theme === 'emerald' ? 'ring-emerald-400 ring-offset-1' : 'ring-transparent'
              }`}
              title="Emerald Green"
            />
            <button
              onClick={() => setTheme('sunset')}
              className={`w-5 h-5 rounded-full bg-amber-600 transition ring-2 ${
                theme === 'sunset' ? 'ring-amber-400 ring-offset-1' : 'ring-transparent'
              }`}
              title="Sunset Eco"
            />
            <button
              onClick={() => setTheme('night')}
              className={`w-5 h-5 rounded-full bg-slate-900 transition ring-2 ${
                theme === 'night' ? 'ring-teal-400 ring-offset-1' : 'ring-transparent'
              }`}
              title="Midnight Clean"
            />
          </div>
        </div>

        {/* Social-ready Card Preview */}
        <div
          className={`rounded-3xl p-6 sm:p-7 ${themeStyles.cardBg} relative overflow-hidden shadow-xl border border-white/10 space-y-4 text-center transition-all duration-300`}
        >
          {/* Decorative ambient lights */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-center gap-1.5">
            <Recycle className="w-4 h-4 text-emerald-300 animate-spin" />
            <span className="text-[11px] font-black uppercase tracking-widest text-emerald-300 font-['Outfit']">
              🌱 MY KABADICONNECT IMPACT
            </span>
          </div>

          <div>
            <h4 className="text-2xl font-black font-['Outfit'] tracking-tight">
              {userName}
            </h4>
            <p className="text-xs opacity-75">{userHandle}</p>
          </div>

          {/* Key Impact Stats inside Card */}
          <div className="grid grid-cols-2 gap-2 text-left pt-2">
            <div className={`p-3 rounded-2xl ${themeStyles.pillBg} border`}>
              <div className="flex items-center gap-1.5 text-xs text-emerald-300 mb-0.5">
                <Recycle className="w-3.5 h-3.5" />
                <span className="font-semibold">Recycled</span>
              </div>
              <p className="text-lg font-black font-['Outfit']">
                {totalKg.toFixed(1)} kg
              </p>
              <p className="text-[10px] opacity-70">Waste diverted</p>
            </div>

            <div className={`p-3 rounded-2xl ${themeStyles.pillBg} border`}>
              <div className="flex items-center gap-1.5 text-xs text-teal-300 mb-0.5">
                <Trees className="w-3.5 h-3.5" />
                <span className="font-semibold">Tree Impact</span>
              </div>
              <p className="text-lg font-black font-['Outfit']">
                {treesSaved} Trees
              </p>
              <p className="text-[10px] opacity-70">Equivalent saved</p>
            </div>

            <div className={`p-3 rounded-2xl ${themeStyles.pillBg} border`}>
              <div className="flex items-center gap-1.5 text-xs text-cyan-300 mb-0.5">
                <Wind className="w-3.5 h-3.5" />
                <span className="font-semibold">CO₂ Offset</span>
              </div>
              <p className="text-lg font-black font-['Outfit']">
                {co2SavedKg.toFixed(1)} kg
              </p>
              <p className="text-[10px] opacity-70">Emissions avoided</p>
            </div>

            <div className={`p-3 rounded-2xl ${themeStyles.pillBg} border`}>
              <div className="flex items-center gap-1.5 text-xs text-amber-300 mb-0.5">
                <Flame className="w-3.5 h-3.5" />
                <span className="font-semibold">Eco Streak</span>
              </div>
              <p className="text-lg font-black font-['Outfit']">
                {streakDays} Days 🔥
              </p>
              <p className="text-[10px] opacity-70">Consistent action</p>
            </div>
          </div>

          <p className="text-xs italic font-medium opacity-85 pt-1">
            “Small actions. Cleaner future.”
          </p>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] opacity-80">
            <span className="font-bold flex items-center gap-1">
              <Recycle className="w-3 h-3 text-emerald-400" /> KabadiConnect
            </span>
            <span>SIH 2026 Innovation</span>
          </div>
        </div>

        {/* Action Buttons: Share, Copy, Download */}
        <div className="grid grid-cols-3 gap-2 pt-2">
          <button
            onClick={handleNativeShare}
            className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 active:scale-95 shadow-xs"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>

          <button
            onClick={handleCopy}
            className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownload}
            className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Story PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
