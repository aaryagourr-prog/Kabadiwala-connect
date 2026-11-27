import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Recycle, 
  Truck, 
  MapPin, 
  Gift, 
  ClipboardList, 
  Sprout, 
  ArrowRight, 
  TrendingUp, 
  IndianRupee, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ChevronRight,
  Package
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { SCRAP_RATES } from '../../mockData';

export const CustomerHome: React.FC = () => {
  const { 
    currentUser, 
    scrapRequests, 
    setActiveTab, 
    setSelectedRequestId 
  } = useApp();

  // Find active requests for this customer (Requested, Accepted, On the Way, Picked Up)
  const myRequests = scrapRequests.filter(r => r.userId === currentUser?.id);
  const activePickup = myRequests.find(r => 
    r.status === 'On the Way' || r.status === 'Accepted' || r.status === 'Requested' || r.status === 'Picked Up'
  ) || myRequests[0];

  const handleTrackActivePickup = (reqId: string) => {
    setSelectedRequestId(reqId);
    setActiveTab('track');
  };

  return (
    <div className="space-y-5 pb-24 animate-in fade-in duration-300">
      {/* Welcome Greeting Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-900 text-white p-6 shadow-xl shadow-emerald-900/15">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/25 border border-emerald-400/30 text-emerald-200 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span>Smart India Hackathon Prototype</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-['Outfit']">
            Welcome to KabadiConnect 👋
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-emerald-100 font-medium">
            “Ready to turn your scrap into value?”
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('sell')}
              className="px-4 py-2.5 bg-white text-emerald-900 rounded-xl font-bold text-xs sm:text-sm hover:bg-emerald-50 transition shadow-md flex items-center gap-1.5"
            >
              <Recycle className="w-4 h-4 text-emerald-600" />
              <span>Sell Scrap Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className="px-4 py-2.5 bg-emerald-600/60 hover:bg-emerald-600/80 border border-emerald-400/40 text-white rounded-xl font-semibold text-xs sm:text-sm transition flex items-center gap-1.5"
            >
              <Gift className="w-4 h-4 text-emerald-200" />
              <span>Exchange for Products</span>
            </button>
          </div>
        </div>

        {/* Decorative background eco ring */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full border-8 border-white/5 pointer-events-none" />
        <div className="absolute right-8 top-6 opacity-15 pointer-events-none">
          <Recycle className="w-36 h-36" />
        </div>
      </div>

      {/* PROMINENT ACTIVE PICKUP CARD (Section 4 Example) */}
      {activePickup && (
        <div className="bg-white rounded-2xl p-5 border-2 border-emerald-500/30 shadow-md shadow-emerald-600/5 relative overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Active Pickup
              </span>
            </div>
            <StatusBadge status={activePickup.status} size="sm" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold text-slate-900">
                  Request #{activePickup.id}
                </span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                  {activePickup.scrapCategory} • {activePickup.quantity} {activePickup.unit}
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Kabadiwala: <strong className="text-slate-900">{activePickup.kabadiwalaName}</strong> • {activePickup.date} ({activePickup.time})
              </p>
              <p className="text-[11px] text-slate-500 truncate max-w-sm">
                📍 {activePickup.address}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleTrackActivePickup(activePickup.id)}
                className="w-full sm:w-auto px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition"
              >
                <Truck className="w-4 h-4" />
                <span>Track Pickup</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7 MAIN FEATURE CARDS (Section 4 Requirements) */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-base font-bold text-slate-900 tracking-tight">
            Explore Services
          </h2>
          <span className="text-xs text-slate-500">Select any action to begin</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {/* 1. Sell Scrap */}
          <button
            onClick={() => setActiveTab('sell')}
            className="group text-left p-4 rounded-2xl bg-white hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 transition shadow-xs hover:shadow-md flex items-start gap-3.5"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <IndianRupee className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition">
                  Sell Scrap
                </h3>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Sell your recyclable scrap and earn instant money.
              </p>
            </div>
          </button>

          {/* 2. Request Pickup */}
          <button
            onClick={() => setActiveTab('sell')}
            className="group text-left p-4 rounded-2xl bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-teal-300 transition shadow-xs hover:shadow-md flex items-start gap-3.5"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <Truck className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-800 transition">
                  Request Pickup
                </h3>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Schedule a convenient scrap pickup at your doorstep.
              </p>
            </div>
          </button>

          {/* 3. Find Nearby Kabadiwala */}
          <button
            onClick={() => setActiveTab('find-kabadiwala')}
            className="group text-left p-4 rounded-2xl bg-white hover:bg-sky-50/50 border border-slate-200 hover:border-sky-300 transition shadow-xs hover:shadow-md flex items-start gap-3.5"
          >
            <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-800 transition">
                  Find Nearby Kabadiwala
                </h3>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 transition" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Find trusted, verified scrap collectors in your area.
              </p>
            </div>
          </button>

          {/* 4. Recycle My Scrap */}
          <button
            onClick={() => {
              setActiveTab('sell');
            }}
            className="group text-left p-4 rounded-2xl bg-white hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 transition shadow-xs hover:shadow-md flex items-start gap-3.5"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <Recycle className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition">
                  Recycle My Scrap
                </h3>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Send your scrap for certified, zero-waste recycling.
              </p>
            </div>
          </button>

          {/* 5. Get Recycled Product */}
          <button
            onClick={() => setActiveTab('products')}
            className="group text-left p-4 rounded-2xl bg-white hover:bg-purple-50/50 border border-slate-200 hover:border-purple-300 transition shadow-xs hover:shadow-md flex items-start gap-3.5"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <Gift className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-purple-800 transition">
                  Get Recycled Product
                </h3>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-0.5 transition" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Exchange eligible scrap for beautiful upcycled products.
              </p>
            </div>
          </button>

          {/* 6. My Requests */}
          <button
            onClick={() => setActiveTab('requests')}
            className="group text-left p-4 rounded-2xl bg-white hover:bg-amber-50/50 border border-slate-200 hover:border-amber-300 transition shadow-xs hover:shadow-md flex items-start gap-3.5"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-800 transition">
                  My Requests
                </h3>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 transition" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Track status and verify scrap for all current orders.
              </p>
            </div>
          </button>

          {/* 7. Recycling Status */}
          <button
            onClick={() => {
              // Find a recycling request
              const recReq = scrapRequests.find(r => r.selectedOption === 'recycle') || scrapRequests[2];
              if (recReq) setSelectedRequestId(recReq.id);
              setActiveTab('recycling');
            }}
            className="group text-left p-4 rounded-2xl bg-white hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 transition shadow-xs hover:shadow-md flex items-start gap-3.5 sm:col-span-2 lg:col-span-3"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <Sprout className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition">
                  Recycling Status & Circular Journey
                </h3>
                <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                  Track Lifecycle <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Track where your scrap is in the recycling journey, from doorstep collection to verified reprocessing plant.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* TODAY'S BENCHMARK SCRAP RATES (Realistic Indian Rates) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Live Scrap Price Benchmark (Rajasthan / NCR)
            </h3>
          </div>
          <span className="text-[11px] text-slate-400">Updated Daily</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {Object.entries(SCRAP_RATES).map(([cat, info]) => (
            <div 
              key={cat}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-center hover:bg-emerald-50/40 transition cursor-pointer"
              onClick={() => setActiveTab('sell')}
            >
              <p className="text-xs font-medium text-slate-600">{cat}</p>
              <p className="text-sm font-extrabold text-emerald-700 mt-0.5">{info.rateRange}</p>
            </div>
          ))}
        </div>
      </div>

      {/* COMMUNITY SUSTAINABILITY IMPACT COUNTER */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
            🌱
          </div>
          <div>
            <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wide">
              Ecosystem Impact
            </h4>
            <p className="text-xs text-emerald-800">
              Together we prevented <strong>3,420 kg</strong> scrap from ending in local landfills this month.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div>
            <p className="text-slate-500">CO₂ Avoided</p>
            <p className="font-extrabold text-emerald-700">4,810 kg</p>
          </div>
          <div className="border-l border-emerald-200 pl-4">
            <p className="text-slate-500">Trees Saved</p>
            <p className="font-extrabold text-emerald-700">68 Equivalent</p>
          </div>
        </div>
      </div>
    </div>
  );
};
