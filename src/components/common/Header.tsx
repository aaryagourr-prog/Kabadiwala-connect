import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Recycle, Leaf, Bell, User, Truck, ChevronRight, Globe } from 'lucide-react';
import { LanguageSelectorModal } from '../language/LanguageSelectorModal';

interface HeaderProps {
  onOpenNotifications?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenNotifications }) => {
  const { currentUser, activeRole, setActiveTab, activeTab, language } = useApp();
  const [isLangOpen, setIsLangOpen] = useState(false);

  const langCode = language === 'hi' ? 'हि' : language === 'hinglish' ? 'Hin' : 'EN';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <button
          onClick={() => setActiveTab(activeRole === 'customer' ? 'home' : 'dashboard')}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition">
            <Recycle className="w-5 h-5 animate-[spin_12s_linear_infinite]" />
            <Leaf className="w-3 h-3 text-emerald-200 absolute -bottom-0.5 -right-0.5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-slate-900 group-hover:text-emerald-700 transition font-['Outfit']">
                KabadiConnect
              </span>
              <span className="hidden sm:inline-block text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                SIH
              </span>
            </div>
            <p className="text-[11px] text-emerald-700 font-medium tracking-wide">
              Turn Waste Into Value.
            </p>
          </div>
        </button>

        {/* User Pill & Profile Navigation */}
        <div className="flex items-center gap-2">
          {/* Active Role Indicator */}
          <div className="hidden md:flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-full text-xs font-semibold text-slate-700 border border-slate-200">
            {activeRole === 'customer' ? (
              <>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Customer App</span>
              </>
            ) : (
              <>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                <span>Kabadiwala Partner</span>
              </>
            )}
          </div>

          {/* Language Switcher Pill */}
          <button
            onClick={() => setIsLangOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition shadow-2xs"
            title="Change Language / भाषा बदलें"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            <span>{langCode}</span>
          </button>

          {/* User Profile Avatar / Link */}
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 p-1.5 rounded-xl border transition ${
              activeTab === 'profile' 
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900' 
                : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
            }`}
          >
            <img
              src={currentUser?.profilePhoto}
              alt={currentUser?.name}
              className="w-7 h-7 rounded-lg object-cover ring-1 ring-emerald-500/30"
              referrerPolicy="no-referrer"
            />
            <span className="hidden sm:inline text-xs font-semibold max-w-[100px] truncate">
              {currentUser?.name?.split(' ')[0]}
            </span>
          </button>
        </div>
      </div>

      <LanguageSelectorModal
        isOpen={isLangOpen}
        onClose={() => setIsLangOpen(false)}
      />
    </header>
  );
};
