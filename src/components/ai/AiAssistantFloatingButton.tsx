import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Bot, Sparkles } from 'lucide-react';
import { AiAssistantModal } from './AiAssistantModal';

export const AiAssistantFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useApp();

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2 pl-3 pr-4 py-2.5 bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white rounded-full shadow-lg hover:shadow-xl hover:shadow-emerald-900/20 active:scale-95 transition-all duration-200 border border-emerald-400/30"
          aria-label="Open AI Assistant"
        >
          {/* Pulsing beacon indicator */}
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
          </span>

          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
            <Bot className="w-4 h-4 text-emerald-100 group-hover:rotate-12 transition-transform" />
          </div>

          <span className="text-xs font-bold tracking-tight text-white flex items-center gap-1">
            <span>{t('aiFloatingBtn')}</span>
            <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
          </span>
        </button>
      </div>

      {/* AI Assistant Dialog */}
      <AiAssistantModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};
