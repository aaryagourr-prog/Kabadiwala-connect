import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Award, RefreshCw, UserCheck, ChevronDown, BookOpen, Truck, User } from 'lucide-react';
import { DemoGuideModal } from './DemoGuideModal';

export const SihDemoBanner: React.FC = () => {
  const { 
    currentUser, 
    activeRole, 
    allUsers, 
    loginAs, 
    switchRole, 
    resetToDefaultData 
  } = useApp();
  
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const customerUsers = allUsers.filter(u => u.role === 'customer');
  const kabadiwalaUsers = allUsers.filter(u => u.role === 'kabadiwala');

  return (
    <>
      <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-emerald-950 text-white text-xs px-3 py-2 border-b border-emerald-800/40 shadow-xs select-none">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* SIH Tag */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 bg-emerald-500/20 text-emerald-300 font-semibold px-2 py-0.5 rounded border border-emerald-500/30">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>SIH 2026 Prototype</span>
            </span>
            <span className="hidden sm:inline text-slate-400 text-[11px]">
              College-level Live Simulation
            </span>
          </div>

          {/* Quick Demo Persona Switcher */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-2.5 py-1 rounded-lg transition text-slate-200 text-xs border border-white/10"
              >
                {activeRole === 'customer' ? (
                  <User className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Truck className="w-3.5 h-3.5 text-amber-400" />
                )}
                <span className="font-medium">
                  {currentUser?.name} ({activeRole === 'customer' ? 'Customer' : 'Kabadiwala'})
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isDropdownOpen && (
                <div 
                  className="absolute right-0 top-full mt-1.5 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 z-50 text-xs"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Switch Customer
                  </div>
                  {customerUsers.slice(0, 3).map(u => (
                    <button
                      key={u.id}
                      onClick={() => loginAs(u.id)}
                      className={`w-full text-left px-3 py-1.5 hover:bg-slate-800 flex items-center justify-between ${currentUser?.id === u.id ? 'text-emerald-400 font-bold bg-slate-800/60' : 'text-slate-300'}`}
                    >
                      <span>{u.name}</span>
                      <span className="text-[10px] text-slate-400">Customer</span>
                    </button>
                  ))}

                  <div className="my-1 border-t border-slate-800"></div>

                  <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Switch Kabadiwala
                  </div>
                  {kabadiwalaUsers.slice(0, 3).map(u => (
                    <button
                      key={u.id}
                      onClick={() => loginAs(u.id)}
                      className={`w-full text-left px-3 py-1.5 hover:bg-slate-800 flex items-center justify-between ${currentUser?.id === u.id ? 'text-amber-400 font-bold bg-slate-800/60' : 'text-slate-300'}`}
                    >
                      <span>{u.name}</span>
                      <span className="text-[10px] text-slate-400">Collector</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick 1-click Role Switch Button */}
            <button
              onClick={() => switchRole(activeRole === 'customer' ? 'kabadiwala' : 'customer')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-2.5 py-1 rounded-lg transition flex items-center gap-1 text-xs"
              title="Toggle role immediately to watch state sync"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Switch to {activeRole === 'customer' ? 'Kabadiwala' : 'Customer'}</span>
            </button>

            {/* SIH Presentation Walkthrough Guide Modal Button */}
            <button
              onClick={() => setIsGuideOpen(true)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-2 py-1 rounded-lg transition flex items-center gap-1 text-xs"
              title="View presentation walkthrough steps"
            >
              <BookOpen className="w-3 h-3 text-emerald-400" />
              <span className="hidden md:inline">Judge Guide</span>
            </button>

            {/* Reset Data Button */}
            <button
              onClick={() => {
                if (window.confirm('Reset all demo requests and data back to initial hackathon defaults?')) {
                  resetToDefaultData();
                }
              }}
              className="text-slate-400 hover:text-rose-300 p-1 transition"
              title="Reset Demo Data"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <DemoGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onSwitchCustomer={() => switchRole('customer')}
        onSwitchKabadiwala={() => switchRole('kabadiwala')}
      />
    </>
  );
};
