import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Recycle, 
  CheckCircle2, 
  Sparkles, 
  ArrowLeft, 
  Leaf, 
  Factory, 
  Droplets, 
  Wind, 
  Award, 
  ArrowRight,
  PackageCheck,
  Truck,
  RefreshCw
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { RecyclingStatus } from '../../types';

export const RecyclingJourneyView: React.FC = () => {
  const { 
    selectedRequestId, 
    getRequestById, 
    getRecyclingForRequest, 
    updateRecyclingStatus,
    setActiveTab, 
    scrapRequests 
  } = useApp();

  // Find request or one that is recycling
  const req = (selectedRequestId ? getRequestById(selectedRequestId) : null) || 
    scrapRequests.find(r => r.selectedOption === 'recycle') || 
    scrapRequests[2];

  const rec = req ? getRecyclingForRequest(req.id) : null;

  // 4 circular stages (Section 12)
  const STAGES: { key: RecyclingStatus; label: string; desc: string; icon: any }[] = [
    { key: 'Scrap Collected', label: 'Scrap Collected', desc: 'Doorstep pickup completed by verified collector', icon: PackageCheck },
    { key: 'Sent for Recycling', label: 'Sent for Recycling', desc: 'Batched & transported to licensed processing hub', icon: Truck },
    { key: 'Under Processing', label: 'Under Processing', desc: 'Cleaning, shredding, and polymer transformation', icon: RefreshCw },
    { key: 'Recycling Completed', label: 'Recycling Completed', desc: 'Converted into reusable raw granules/sheets', icon: Sparkles },
  ];

  const currentStatus: RecyclingStatus = rec?.recyclingStatus || 'Under Processing';

  const getStageIndex = (s: RecyclingStatus): number => {
    switch (s) {
      case 'Scrap Collected': return 0;
      case 'Sent for Recycling': return 1;
      case 'Under Processing': return 2;
      case 'Recycling Completed': return 3;
      default: return 0;
    }
  };

  const currentStageIndex = getStageIndex(currentStatus);
  const isCompleted = currentStatus === 'Recycling Completed';

  const handleAdvanceRecycling = () => {
    if (!req) return;
    if (currentStatus === 'Scrap Collected') updateRecyclingStatus(req.id, 'Sent for Recycling');
    else if (currentStatus === 'Sent for Recycling') updateRecyclingStatus(req.id, 'Under Processing');
    else if (currentStatus === 'Under Processing') updateRecyclingStatus(req.id, 'Recycling Completed');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-24 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
        <button
          onClick={() => setActiveTab('requests')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-1"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Requests
        </button>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
              Circular Economy Verification
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
              Your Recycling Journey ♻️
            </h1>
            <p className="text-xs text-slate-500">
              Request #{req?.id || 'KC-2026-1022'} • {req?.scrapCategory} ({rec?.quantity || 8} kg)
            </p>
          </div>
          <StatusBadge status={currentStatus} size="md" />
        </div>
      </div>

      {/* RECYCLING PROGRESS TRACKER (Section 12 Requirements) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg">🌱</span>
            <h2 className="text-base font-bold text-slate-900">
              {req?.scrapCategory} • {rec?.quantity || 8} kg
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Hub: {rec?.facilityName || 'GreenCycle Eco Plant'}
          </span>
        </div>

        {/* Vertical Sustainability Timeline */}
        <div className="relative pl-6 space-y-6 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-100">
          {STAGES.map((stage, idx) => {
            const isStageDone = currentStageIndex > idx;
            const isStageCurrent = currentStageIndex === idx;
            const isUpcoming = currentStageIndex < idx;

            const Icon = stage.icon;

            return (
              <div key={stage.key} className="relative flex items-start gap-4">
                {/* Visual Icon Pin */}
                <div
                  className={`absolute -left-6 w-8 h-8 rounded-full border-2 flex items-center justify-center transition ${
                    isStageDone
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                      : isStageCurrent
                      ? 'bg-teal-600 border-teal-400 text-white shadow-md ring-4 ring-teal-100 animate-pulse'
                      : 'bg-white border-slate-300 text-slate-400'
                  }`}
                >
                  {isStageDone ? (
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <Icon className={`w-4 h-4 ${isStageCurrent ? 'animate-spin-slow' : ''}`} />
                  )}
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-sm font-bold ${
                        isStageDone
                          ? 'text-emerald-900'
                          : isStageCurrent
                          ? 'text-teal-950 font-extrabold text-base'
                          : 'text-slate-400'
                      }`}
                    >
                      {stage.label}
                    </h3>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        isStageCurrent
                          ? 'bg-teal-100 text-teal-800'
                          : isStageDone
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {isStageDone ? '✓ Completed' : isStageCurrent ? '● Current Status' : '○ Upcoming'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{stage.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section 12 Completion Screen */}
        {isCompleted ? (
          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-400 text-center space-y-2 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-md shadow-emerald-600/20">
              🌱
            </div>
            <h3 className="text-xl font-extrabold text-emerald-950 font-['Outfit']">
              🌱 Recycling Completed
            </h3>
            <p className="text-sm text-emerald-800">
              “Your scrap has successfully completed its recycling journey.”
            </p>
            <div className="pt-2">
              <button
                onClick={() => alert(`Certificate of Circular Sustainability generated for ${req?.scrapCategory} (${rec?.quantity} kg)`)}
                className="px-4 py-2 bg-white text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold shadow-xs hover:bg-emerald-50 inline-flex items-center gap-1.5"
              >
                <Award className="w-4 h-4 text-emerald-600" />
                <span>Download Green Impact Certificate</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">Next stage updates automatically when plant confirms batch.</span>
            <button
              onClick={handleAdvanceRecycling}
              className="font-bold text-emerald-700 hover:underline flex items-center gap-1"
              title="Advance recycling stage for hackathon demonstration"
            >
              <span>Advance Stage (SIH Demo)</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>

      {/* ENVIRONMENTAL IMPACT SAVED STATS */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <Leaf className="w-4 h-4 text-emerald-600" />
          Verified Ecological Savings
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100">
            <Wind className="w-5 h-5 text-emerald-700 mx-auto mb-1" />
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block">CO₂ Emissions Avoided</span>
            <span className="text-lg font-extrabold text-emerald-900">
              {rec?.co2SavedKg || 14.8} kg
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100">
            <Droplets className="w-5 h-5 text-sky-700 mx-auto mb-1" />
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Fresh Water Conserved</span>
            <span className="text-lg font-extrabold text-sky-900">
              {rec?.waterSavedLiters || 42} Liters
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-100 col-span-2 sm:col-span-1">
            <Factory className="w-5 h-5 text-teal-700 mx-auto mb-1" />
            <span className="text-[10px] text-slate-500 uppercase tracking-wider block">Reprocessing Facility</span>
            <span className="text-xs font-bold text-teal-950 block mt-1 truncate">
              {rec?.facilityName || 'GreenCycle Sikar Plant'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
