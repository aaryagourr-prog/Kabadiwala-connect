import React from 'react';
import { useApp } from '../../context/AppContext';
import { Globe, Check, X } from 'lucide-react';
import { Language } from '../../types';

interface LanguageSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LanguageSelectorModal: React.FC<LanguageSelectorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { language, setLanguage, t } = useApp();

  if (!isOpen) return null;

  const LANGUAGES: { id: Language; label: string; subLabel: string; flag: string; sample: string }[] = [
    {
      id: 'en',
      label: 'English',
      subLabel: 'Standard English interface',
      flag: '🇬🇧',
      sample: 'Sell scrap, track pickups & view environmental impact',
    },
    {
      id: 'hi',
      label: 'हिन्दी (Hindi)',
      subLabel: 'पूर्ण हिन्दी इंटरफ़ेस',
      flag: '🇮🇳',
      sample: 'कबाड़ बेचें, पिकअप ट्रैक करें और पर्यावरण में योगदान दें',
    },
    {
      id: 'hinglish',
      label: 'Hinglish (Roman Hindi)',
      subLabel: 'Simple conversational Hindi in English script',
      flag: '✨',
      sample: 'Apna scrap becho, doorstep pickup track karo & eco points jeeto',
    },
  ];

  const handleSelect = (langId: Language) => {
    setLanguage(langId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-slate-200 shadow-2xl space-y-4 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-sm">
                {t('selectLanguage')}
              </h3>
              <p className="text-[11px] text-slate-500">
                Change interface language anytime
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5 pt-1">
          {LANGUAGES.map((lang) => {
            const isSelected = language === lang.id;
            return (
              <button
                key={lang.id}
                onClick={() => handleSelect(lang.id)}
                className={`w-full p-3.5 rounded-2xl border text-left transition flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-emerald-50/80 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/20'
                    : 'bg-slate-50/70 hover:bg-slate-100/70 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{lang.flag}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{lang.label}</h4>
                      {isSelected && (
                        <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{lang.subLabel}</p>
                    <p className="text-[11px] text-emerald-800 font-medium italic mt-1 bg-white/70 p-1.5 rounded-lg border border-slate-100">
                      "{lang.sample}"
                    </p>
                  </div>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-1">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span>Saved to your profile preferences</span>
          <button
            onClick={onClose}
            className="text-xs font-bold text-slate-700 hover:text-slate-900 px-3 py-1.5 rounded-lg hover:bg-slate-100"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
