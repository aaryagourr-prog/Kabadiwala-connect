import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Truck, 
  CheckCircle2, 
  Clock, 
  IndianRupee, 
  Scale, 
  TrendingUp, 
  MapPin, 
  Calendar, 
  X, 
  AlertCircle, 
  Phone, 
  Sparkles, 
  ArrowRight,
  Filter,
  PackageCheck,
  Recycle,
  Navigation,
  MessageSquare,
  Star,
  UserCheck
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { VerifyScrapModal } from './VerifyScrapModal';
import { RateManagementModal } from './RateManagementModal';
import { ScrapRequest } from '../../types';
import { RequestChatModal } from '../chat/RequestChatModal';
import { SimulatedCallModal } from '../call/SimulatedCallModal';
import { CollectorReviewsModal } from '../reviews/CollectorReviewsModal';

export const KabadiwalaDashboard: React.FC = () => {
  const { 
    currentUser, 
    scrapRequests, 
    acceptPickupRequest, 
    rejectPickupRequest, 
    updateRequestStatus, 
    setActiveTab, 
    setSelectedRequestId,
    getReviewsForKabadiwala,
    getKabadiwalaById
  } = useApp();

  const [activeSection, setActiveSection] = useState<'requests' | 'active' | 'routes' | 'recycling' | 'reviews'>('requests');
  const [isAvailable, setIsAvailable] = useState<boolean>(true);
  const [verifyModalRequest, setVerifyModalRequest] = useState<ScrapRequest | null>(null);
  const [showRatesModal, setShowRatesModal] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Chat & Calling states
  const [chatRequestId, setChatRequestId] = useState<string | null>(null);
  const [callInfo, setCallInfo] = useState<{ name: string; phone: string } | null>(null);
  const [showReviewsModal, setShowReviewsModal] = useState<boolean>(false);

  const kabadiwalaData = getKabadiwalaById(currentUser?.id || 'kab-1');
  const collectorReviews = getReviewsForKabadiwala(currentUser?.id || 'kab-1');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Filter requests
  const newRequests = scrapRequests.filter(r => r.status === 'Requested');
  const activePickups = scrapRequests.filter(r => 
    r.status === 'Accepted' || r.status === 'On the Way' || r.status === 'Picked Up'
  );
  const completedPickups = scrapRequests.filter(r => r.status === 'Completed');

  // Stats calculation
  const totalScrapKg = completedPickups.reduce((acc, r) => acc + (r.verifiedQuantity || r.quantity || 0), 0) + 240;
  const todayEarnings = completedPickups.reduce((acc, r) => acc + (r.finalPrice || r.estimatedPrice || 0), 0) + 1250;

  const handleAccept = (req: ScrapRequest) => {
    acceptPickupRequest(req.id);
    showToast(`Request #${req.id} Accepted! Customer has been notified.`);
    setActiveSection('active');
  };

  const handleReject = (req: ScrapRequest) => {
    if (confirm(`Reject pickup request #${req.id}?`)) {
      rejectPickupRequest(req.id);
      showToast(`Request #${req.id} rejected.`);
    }
  };

  return (
    <div className="space-y-5 pb-24 animate-in fade-in duration-200">
      {/* Toast notification banner */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-xl border border-emerald-500/50 flex items-center gap-2.5 animate-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Top Profile & Availability Header (Section 16) */}
      <div className="bg-gradient-to-br from-amber-700 via-amber-800 to-slate-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&auto=format&fit=crop&q=80"
              alt="Rajesh Kumar"
              className="w-16 h-16 rounded-2xl object-cover ring-2 ring-amber-400/80 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black font-['Outfit']">
                  Hello, Rajesh Kumar 👋
                </h1>
              </div>
              <p className="text-xs text-amber-200 mt-0.5">
                Certified Collector • Laxmangarh & Jaipur Road Zone
              </p>
              <div className="mt-2 flex items-center gap-2">
                {/* Toggleable Availability Switch (Section 16) */}
                <button
                  onClick={() => setIsAvailable(!isAvailable)}
                  className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition ${
                    isAvailable
                      ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/40'
                      : 'bg-slate-700 text-slate-300 border border-slate-600'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`}></span>
                  <span>{isAvailable ? '🟢 Available for Pickups' : '🔴 On Break'}</span>
                </button>

                <button
                  onClick={() => setShowRatesModal(true)}
                  className="px-3 py-1 rounded-full bg-amber-500/30 hover:bg-amber-500/50 text-amber-200 border border-amber-400/40 text-xs font-bold flex items-center gap-1 transition"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Manage Rates</span>
                </button>

                <button
                  onClick={() => setShowReviewsModal(true)}
                  className="px-3 py-1 rounded-full bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/40 text-xs font-bold flex items-center gap-1 transition"
                  title="View Customer Reviews"
                >
                  <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                  <span>{kabadiwalaData?.rating || 4.9} ({kabadiwalaData?.totalReviews || 142} reviews)</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative background wheel */}
        <div className="absolute right-4 bottom-[-10px] opacity-10 pointer-events-none">
          <Truck className="w-48 h-48" />
        </div>
      </div>

      {/* 4 QUICK STATS CARDS (Section 16 Requirements) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Today's Pickups */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Today's Pickups</span>
            <Truck className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-['Outfit']">
            {activePickups.length + 5}
          </div>
          <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
            {newRequests.length} pending requests
          </p>
        </div>

        {/* Completed Pickups */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Completed Pickups</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-['Outfit']">
            {completedPickups.length + 18}
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">100% on-time fulfillment</p>
        </div>

        {/* Total Scrap Collected */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Total Scrap Collected</span>
            <Scale className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 font-['Outfit']">
            {totalScrapKg} kg
          </div>
          <p className="text-[11px] text-teal-700 font-medium mt-0.5">
            Diverted from landfill
          </p>
        </div>

        {/* Today's Earnings */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Today's Earnings</span>
            <IndianRupee className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-800 font-['Outfit']">
            ₹{todayEarnings}
          </div>
          <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
            Direct customer margins
          </p>
        </div>
      </div>

      {/* SECTION TABS (Section 16 Navigation) */}
      <div className="flex p-1 bg-slate-100 rounded-2xl overflow-x-auto gap-1">
        <button
          onClick={() => setActiveSection('requests')}
          className={`flex-1 min-w-[130px] py-2 px-3 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
            activeSection === 'requests'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>New Requests</span>
          {newRequests.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] flex items-center justify-center font-extrabold">
              {newRequests.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveSection('active')}
          className={`flex-1 min-w-[130px] py-2 px-3 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
            activeSection === 'active'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>Active Pickups</span>
          {activePickups.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-purple-600 text-white text-[10px] flex items-center justify-center font-extrabold">
              {activePickups.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveSection('routes')}
          className={`flex-1 min-w-[130px] py-2 px-3 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
            activeSection === 'routes'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Today's Routes</span>
        </button>

        <button
          onClick={() => setActiveSection('recycling')}
          className={`flex-1 min-w-[130px] py-2 px-3 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
            activeSection === 'recycling'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Recycle className="w-3.5 h-3.5" />
          <span>Recycling Batches</span>
        </button>

        <button
          onClick={() => setActiveSection('reviews')}
          className={`flex-1 min-w-[130px] py-2 px-3 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 ${
            activeSection === 'reviews'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span>My Reviews ({collectorReviews.length})</span>
        </button>
      </div>

      {/* SECTION 17 & 18: NEW PICKUP REQUESTS LIST */}
      {activeSection === 'requests' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Incoming Pickup Requests ({newRequests.length})
            </h2>
            <span className="text-xs text-slate-500">Respond within 15 minutes</span>
          </div>

          {newRequests.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-800">All caught up!</p>
              <p className="text-xs text-slate-500 mt-0.5">
                No new incoming requests right now. Check active pickups.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {newRequests.map((req) => (
                <div
                  key={req.id}
                  className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs hover:border-amber-400 transition space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        #{req.id}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900">
                        {req.customerName}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      📍 1.2 km away
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Scrap Category</span>
                      <strong className="text-slate-800">{req.scrapCategory}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Estimated Quantity</span>
                      <strong className="text-slate-800">{req.quantity} {req.unit}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Time Slot</span>
                      <strong className="text-slate-800">{req.date} ({req.time})</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Service Mode</span>
                      <strong className="text-emerald-800 capitalize">
                        {req.selectedOption === 'sell' ? '💰 Sell Scrap' : req.selectedOption === 'recycle' ? '♻️ Recycling' : '🎁 Product'}
                      </strong>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{req.address}</span>
                  </div>

                  {req.additionalNotes && (
                    <p className="text-[11px] text-slate-500 italic bg-amber-50/40 p-2 rounded-xl">
                      Note from customer: “{req.additionalNotes}”
                    </p>
                  )}

                  {/* Action Buttons (Section 17 & 18 Requirements) */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setChatRequestId(req.id)}
                      className="px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                      title="Chat with Customer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Chat</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleReject(req)}
                        className="px-4 py-2 border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-xl text-xs font-bold transition flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                      <button
                        onClick={() => handleAccept(req)}
                        className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/20 transition flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Accept Request</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 19: ACTIVE PICKUPS MANAGEMENT */}
      {activeSection === 'active' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Active Pickups in Progress ({activePickups.length})
            </h2>
            <span className="text-xs text-slate-500">Advance status as you proceed</span>
          </div>

          {activePickups.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 p-6">
              <Truck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-800">No active pickups right now</p>
              <p className="text-xs text-slate-500 mt-0.5">
                Accept incoming requests from the "New Requests" tab.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {activePickups.map((req) => (
                <div
                  key={req.id}
                  className="bg-white rounded-3xl p-5 border-2 border-emerald-500/30 shadow-xs space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                        #{req.id}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900">
                        {req.customerName}
                      </h3>
                    </div>
                    <StatusBadge status={req.status} size="sm" />
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <p className="font-semibold text-slate-900">
                      {req.scrapCategory} • {req.quantity} {req.unit} ({req.selectedOption === 'sell' ? '💰 Sell Scrap' : '♻️ Recycling'})
                    </p>
                    <p className="flex items-center gap-1 text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{req.address}</span>
                    </p>
                    <p className="flex items-center gap-1 text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Scheduled: {req.date} ({req.time})</span>
                    </p>
                  </div>

                  {/* ACTIVE PICKUP ACTION BUTTONS (Section 19 Requirements) */}
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setChatRequestId(req.id)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Chat</span>
                      </button>

                      <button
                        onClick={() => setCallInfo({ name: req.customerName, phone: req.customerMobile || '+91 98765 43210' })}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call Customer</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* 1. Accepted -> Start Journey */}
                      {req.status === 'Accepted' && (
                        <button
                          onClick={() => {
                            updateRequestStatus(req.id, 'On the Way');
                            showToast(`Status updated: On the Way to ${req.customerName}`);
                          }}
                          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition"
                        >
                          <Truck className="w-4 h-4" />
                          <span>Start Journey / On the Way</span>
                        </button>
                      )}

                      {/* 2. On the Way -> Mark as Scrap Picked Up */}
                      {req.status === 'On the Way' && (
                        <button
                          onClick={() => {
                            updateRequestStatus(req.id, 'Picked Up');
                            showToast(`Marked #${req.id} as Scrap Picked Up! Ready to weigh.`);
                          }}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center gap-1.5 transition"
                        >
                          <PackageCheck className="w-4 h-4" />
                          <span>Mark as Scrap Picked Up</span>
                        </button>
                      )}

                      {/* 3. Picked Up -> Verify Scrap Weight & Calculate Price (Section 20) */}
                      {req.status === 'Picked Up' && (
                        <button
                          onClick={() => setVerifyModalRequest(req)}
                          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-md shadow-amber-600/20 flex items-center gap-1.5 transition"
                        >
                          <Scale className="w-4 h-4" />
                          <span>Verify Scrap Weight & Calculate Price</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION 22: TODAY'S ROUTES & SCHEDULE */}
      {activeSection === 'routes' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Optimized Collection Route
              </h3>
              <p className="text-xs text-slate-500">
                AI Sequence: Minimizes fuel consumption across Laxmangarh & Jaipur Road
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Total Route: 4.8 km
            </span>
          </div>

          <div className="space-y-3">
            {[
              { stop: 1, name: 'Priya Sharma', address: 'Flat 402, Green Meadows, Jaipur Road', time: '11:00 AM', scrap: '12 kg Plastic', eta: 'Next Stop' },
              { stop: 2, name: 'Vikram Mehta', address: 'Plot 18, Ward 5, Main Bazar', time: '12:30 PM', scrap: '25 kg Iron/Steel', eta: '1.2 km away' },
              { stop: 3, name: 'Rohan Verma', address: 'Sector 3, Modi College Road', time: '02:00 PM', scrap: '15 kg Cardboard', eta: '2.4 km away' },
            ].map((route) => (
              <div
                key={route.stop}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {route.stop}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">{route.name}</h4>
                    <p className="text-[11px] text-slate-500 truncate max-w-xs">{route.address}</p>
                    <span className="text-[10px] text-emerald-800 font-semibold">{route.scrap} • {route.time}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] font-bold text-purple-700 block">{route.eta}</span>
                  <button
                    onClick={() => alert(`Starting Google Maps navigation to ${route.address}`)}
                    className="mt-1 px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg text-[10px] font-bold inline-flex items-center gap-1"
                  >
                    <Navigation className="w-3 h-3 text-emerald-600" />
                    <span>Navigate</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 23: RECYCLING RECORDS & BATCH DISPATCH */}
      {activeSection === 'recycling' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Wholesale Recycling Hub Dispatches
              </h3>
              <p className="text-xs text-slate-500">
                Traceable scrap handoffs to certified recycling plants
              </p>
            </div>
            <button
              onClick={() => alert('New batch dispatch logged to GreenCycle Sikar Hub')}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
            >
              + Dispatch Batch
            </button>
          </div>

          <div className="space-y-3">
            {[
              { id: 'BATCH-2026-091', plant: 'GreenCycle Eco Plant, Sikar', type: 'Mixed Plastics (HDPE/PET)', weight: '180 kg', date: 'Yesterday', status: 'Delivered' },
              { id: 'BATCH-2026-089', plant: 'Rajasthan Paper Reprocessors', type: 'Corrugated Cardboard', weight: '340 kg', date: '4 days ago', status: 'Recycled' },
            ].map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono text-emerald-900">{b.id}</span>
                    <strong className="text-xs text-slate-900">{b.type}</strong>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Hub: {b.plant} • Weighed: <strong>{b.weight}</strong> ({b.date})
                  </p>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full self-start sm:self-auto">
                  ✓ {b.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CUSTOMER REVIEWS & RATINGS SECTION */}
      {activeSection === 'reviews' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-black text-slate-900 font-['Outfit']">
                Customer Ratings & Feedback
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Real household reviews submitted after scrap pickup completion
              </p>
            </div>

            <button
              onClick={() => setShowReviewsModal(true)}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 text-xs font-bold rounded-xl transition shadow-xs flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Star className="w-4 h-4 fill-slate-900 text-slate-900" />
              <span>Full Reviews View</span>
            </button>
          </div>

          {/* Rating Snapshot Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-amber-50 border border-amber-200/80 p-5 rounded-2xl flex items-center gap-4">
              <div className="text-3xl font-black text-amber-950 font-['Outfit']">
                {kabadiwalaData?.rating || 4.9}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs font-bold text-amber-900">
                  {kabadiwalaData?.totalReviews || 142} verified customer reviews
                </p>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200/80 p-5 rounded-2xl flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>99.4% Scale Accuracy</span>
              </div>
              <p className="text-[11px] text-emerald-700">Class-III calibrated digital weighing scale</p>
            </div>

            <div className="bg-purple-50 border border-purple-200/80 p-5 rounded-2xl flex flex-col justify-center">
              <div className="flex items-center gap-1.5 text-xs font-bold text-purple-900 mb-1">
                <Clock className="w-4 h-4 text-purple-600" />
                <span>97.8% On-Time Arrival</span>
              </div>
              <p className="text-[11px] text-purple-700">Within scheduled household time slot</p>
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Recent Feedback ({collectorReviews.length})
            </h4>

            {collectorReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
                      {rev.customerName.charAt(0)}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">
                        {rev.customerName}
                      </span>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= rev.rating
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  "{rev.comment}"
                </p>

                {rev.tags && rev.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {rev.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium bg-white text-slate-600 px-2 py-0.5 rounded-md border border-slate-200"
                      >
                        ✓ {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VERIFY SCRAP MODAL (Section 20) */}
      {verifyModalRequest && (
        <VerifyScrapModal
          request={verifyModalRequest}
          onClose={() => setVerifyModalRequest(null)}
          onSuccess={() => {
            showToast(`Scrap verified! Amount calculated & request completed.`);
            setActiveSection('requests');
          }}
        />
      )}

      {/* RATES MODAL (Section 21) */}
      {showRatesModal && (
        <RateManagementModal onClose={() => setShowRatesModal(false)} />
      )}

      {/* REQUEST CHAT MODAL */}
      {chatRequestId && (
        <RequestChatModal
          isOpen={!!chatRequestId}
          onClose={() => setChatRequestId(null)}
          requestId={chatRequestId}
          onStartCall={() => {
            const req = scrapRequests.find(r => r.id === chatRequestId);
            if (req) {
              setChatRequestId(null);
              setCallInfo({
                name: req.customerName,
                phone: req.customerMobile || '+91 98765 43210'
              });
            }
          }}
        />
      )}

      {/* SIMULATED VOICE CALL MODAL */}
      {callInfo && (
        <SimulatedCallModal
          isOpen={!!callInfo}
          onClose={() => setCallInfo(null)}
          callerName={callInfo.name}
          callerRole="Customer"
          phoneNumber={callInfo.phone}
          avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
        />
      )}

      {/* COLLECTOR REVIEWS MODAL */}
      <CollectorReviewsModal
        isOpen={showReviewsModal}
        onClose={() => setShowReviewsModal(false)}
        kabadiwala={kabadiwalaData || null}
      />
    </div>
  );
};
