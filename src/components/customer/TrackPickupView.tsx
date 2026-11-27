import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CheckCircle2, 
  Clock, 
  Truck, 
  PackageCheck, 
  MapPin, 
  Phone, 
  Calendar, 
  ArrowRight, 
  ArrowLeft,
  IndianRupee, 
  Sparkles,
  AlertCircle,
  Share2,
  MessageSquare,
  Star
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { PickupStatus } from '../../types';
import { RequestChatModal } from '../chat/RequestChatModal';
import { SimulatedCallModal } from '../call/SimulatedCallModal';
import { CollectorReviewsModal } from '../reviews/CollectorReviewsModal';
import { WriteReviewModal } from '../reviews/WriteReviewModal';

export const TrackPickupView: React.FC = () => {
  const { 
    selectedRequestId, 
    getRequestById, 
    getKabadiwalaById, 
    setActiveTab, 
    updateRequestStatus,
    scrapRequests,
    t
  } = useApp();

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCallOpen, setIsCallOpen] = useState(false);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);

  // Active request or fallback to KC-2026-1024
  const req = (selectedRequestId ? getRequestById(selectedRequestId) : null) || scrapRequests[0];
  const kabadiwala = req ? getKabadiwalaById(req.kabadiwalaId) : null;

  if (!req) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900">No Request Selected</h3>
        <p className="text-xs text-slate-500 mt-1">Please select an active pickup to track.</p>
        <button
          onClick={() => setActiveTab('home')}
          className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // 5 standard progression stages (Section 9)
  const STAGES: { key: PickupStatus; label: string; defaultNote: string }[] = [
    { key: 'Requested', label: 'Requested', defaultNote: 'Pickup request created & assigned' },
    { key: 'Accepted', label: 'Accepted', defaultNote: 'Collector confirmed scheduled slot' },
    { key: 'On the Way', label: 'On the Way', defaultNote: 'Collector en route with digital scale' },
    { key: 'Picked Up', label: 'Scrap Picked Up', defaultNote: 'Weighed & loaded onto vehicle' },
    { key: 'Completed', label: 'Completed', defaultNote: 'Scrap verified & transaction finished' },
  ];

  const getStageIndex = (status: PickupStatus): number => {
    switch (status) {
      case 'Requested': return 0;
      case 'Accepted': return 1;
      case 'On the Way': return 2;
      case 'Picked Up': return 3;
      case 'Completed': return 4;
      case 'Rejected': return -1;
      default: return 0;
    }
  };

  const currentStageIndex = getStageIndex(req.status);

  // Fast demo button to advance status directly from here (for SIH evaluators!)
  const advanceDemoStatus = () => {
    if (req.status === 'Requested') updateRequestStatus(req.id, 'Accepted');
    else if (req.status === 'Accepted') updateRequestStatus(req.id, 'On the Way');
    else if (req.status === 'On the Way') updateRequestStatus(req.id, 'Picked Up');
    else if (req.status === 'Picked Up') updateRequestStatus(req.id, 'Completed');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-24 animate-in fade-in duration-200">
      {/* Top Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveTab('requests')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" /> Back to My Requests
          </button>
          <StatusBadge status={req.status} size="md" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Live Order Tracker
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
              Track Your Pickup
            </h1>
            <p className="text-xs text-emerald-800 font-bold font-mono mt-0.5">
              Request #{req.id}
            </p>
          </div>

          <div className="text-left sm:text-right bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <span className="text-[11px] text-slate-500 block">Scrap Details</span>
            <span className="text-xs font-bold text-slate-900">
              {req.scrapCategory} • {req.quantity} {req.unit}
            </span>
            <span className="text-[10px] text-emerald-700 block font-semibold capitalize">
              {req.selectedOption === 'sell' ? '💰 Sell Scrap' : req.selectedOption === 'recycle' ? '♻️ Recycling' : '🎁 Recycled Product'}
            </span>
          </div>
        </div>
      </div>

      {/* PROGRESS TRACKER (Section 9 Requirements) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Pickup Journey</h2>
          <span className="text-xs text-slate-500">Live Status Updates</span>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 space-y-6 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {STAGES.map((stage, idx) => {
            const isCompleted = currentStageIndex > idx;
            const isCurrent = currentStageIndex === idx;
            const isUpcoming = currentStageIndex < idx;

            // Find matching timeline event if recorded
            const event = req.timeline.find(t => t.status === stage.key);
            const timestamp = event?.timestamp || (isCompleted ? 'Completed' : isCurrent ? 'Active Now' : 'Pending');

            return (
              <div key={stage.key} className="relative flex items-start gap-4 group">
                {/* Node icon */}
                <div
                  className={`absolute -left-6 w-8 h-8 rounded-full border-2 flex items-center justify-center transition ${
                    isCompleted
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                      : isCurrent
                      ? 'bg-purple-600 border-purple-400 text-white shadow-md ring-4 ring-purple-100 animate-pulse'
                      : 'bg-white border-slate-300 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                  ) : isCurrent ? (
                    <Truck className="w-4 h-4 animate-bounce" />
                  ) : (
                    <span className="text-xs font-bold">{idx + 1}</span>
                  )}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-sm font-bold ${
                        isCompleted
                          ? 'text-emerald-900'
                          : isCurrent
                          ? 'text-purple-900 font-extrabold text-base'
                          : 'text-slate-400'
                      }`}
                    >
                      {stage.label}
                    </h3>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                        isCurrent
                          ? 'bg-purple-100 text-purple-800'
                          : isCompleted
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mt-0.5">
                    {event?.note || stage.defaultNote}
                  </p>

                  {/* If Current is 'On the Way', show arrival notice */}
                  {isCurrent && stage.key === 'On the Way' && (
                    <div className="mt-2 p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 space-y-1">
                      <p className="font-semibold flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5 text-purple-600 animate-bounce" />
                        Collector is on the way to your address!
                      </p>
                      <p className="text-[11px] text-purple-700">
                        Please keep the scrap readily accessible. A calibrated digital weighing scale will be used.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Section 10 & 11 Transition Buttons */}
        <div className="pt-4 border-t border-slate-100 space-y-2.5">
          {req.status === 'Picked Up' || req.status === 'Completed' ? (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-emerald-950">
                  Scrap Has Been Weighed & Picked Up!
                </p>
                <p className="text-xs text-emerald-800">
                  Verified Quantity: <strong>{req.verifiedQuantity || req.quantity} {req.unit}</strong>
                  {req.selectedOption === 'sell' && ` • Final Payout: ₹${req.finalPrice || req.estimatedPrice || 231}`}
                </p>
              </div>
              <button
                onClick={() => setActiveTab('verification')}
                className="w-full sm:w-auto px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 transition"
              >
                <span>View Scrap Verification & Price</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
              <span>Next update will appear when scrap is collected.</span>
              {/* Quick simulation helper for presentation */}
              <button
                onClick={advanceDemoStatus}
                className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1"
                title="Advance this order status for presentation"
              >
                <span>Advance Status (SIH Demo)</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* KABADIWALA CONTACT & LOCATION CARD */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Assigned Scrap Collector
          </h3>
          <button
            onClick={() => setIsReviewsOpen(true)}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline"
          >
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{kabadiwala?.rating || 4.8} ({kabadiwala?.totalReviews || 142} reviews)</span>
          </button>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={kabadiwala?.photo || kabadiwala?.profilePhoto || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80'}
              alt={req.kabadiwalaName}
              className="w-12 h-12 rounded-2xl object-cover ring-1 ring-slate-200"
            />
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">
                {req.kabadiwalaName}
              </h4>
              <p className="text-xs text-slate-500">
                {kabadiwala?.vehicle || 'Three-Wheeler Tempo'} • {kabadiwala?.area || 'Laxmangarh Sector 3'}
              </p>
              <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                {kabadiwala?.mobile || kabadiwala?.contact || '+91 98290 12345'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Live Chat with Collector */}
            <button
              onClick={() => setIsChatOpen(true)}
              className="p-2.5 sm:px-3 sm:py-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition flex items-center gap-1.5 text-xs font-bold shadow-2xs"
              title="Chat with Scrap Collector"
            >
              <MessageSquare className="w-4 h-4 text-emerald-700" />
              <span className="hidden sm:inline">Chat</span>
            </button>

            {/* In-app Voice Call */}
            <button
              onClick={() => setIsCallOpen(true)}
              className="p-2.5 sm:px-3 sm:py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white transition flex items-center gap-1.5 text-xs font-bold shadow-xs"
              title="Call Scrap Collector"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">Call</span>
            </button>
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
          <div className="flex items-center gap-2 text-slate-600">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">{req.address}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Scheduled: {req.date} • {req.time}</span>
          </div>
        </div>

        {/* Completed Pickup Rate & Review Prompt */}
        {(req.status === 'Completed' || req.status === 'Picked Up') && (
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-900">How was your pickup experience?</h5>
                <p className="text-[11px] text-slate-600">Rate Rajesh Kumar on weight accuracy & punctuality</p>
              </div>
            </div>
            <button
              onClick={() => setIsWriteReviewOpen(true)}
              className="w-full sm:w-auto px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-xl text-xs font-bold transition shadow-xs whitespace-nowrap"
            >
              Rate Collector ⭐
            </button>
          </div>
        )}
      </div>

      {/* Modals */}
      <RequestChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        requestId={req.id}
        onStartCall={() => {
          setIsChatOpen(false);
          setIsCallOpen(true);
        }}
      />

      <SimulatedCallModal
        isOpen={isCallOpen}
        onClose={() => setIsCallOpen(false)}
        callerName={kabadiwala?.name || req.kabadiwalaName}
        callerRole="Assigned Scrap Collector"
        phoneNumber={kabadiwala?.mobile || kabadiwala?.contact || '+91 98290 12345'}
        avatar={kabadiwala?.photo || kabadiwala?.profilePhoto}
      />

      <CollectorReviewsModal
        isOpen={isReviewsOpen}
        onClose={() => setIsReviewsOpen(false)}
        kabadiwala={kabadiwala || null}
        requestId={req.id}
      />

      <WriteReviewModal
        isOpen={isWriteReviewOpen}
        onClose={() => setIsWriteReviewOpen(false)}
        kabadiwalaId={req.kabadiwalaId}
        kabadiwalaName={req.kabadiwalaName}
        requestId={req.id}
      />
    </div>
  );
};
