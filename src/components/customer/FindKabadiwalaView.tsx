import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  MapPin, 
  Star, 
  Phone, 
  Truck, 
  CheckCircle2, 
  Search, 
  Filter, 
  ArrowRight,
  ShieldCheck,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { Kabadiwala } from '../../types';
import { CollectorReviewsModal } from '../reviews/CollectorReviewsModal';
import { SimulatedCallModal } from '../call/SimulatedCallModal';

export const FindKabadiwalaView: React.FC = () => {
  const { kabadiwalas, setActiveTab, setSelectedRequestId } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'nearest' | 'rated' | 'available'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Review & Call Modal States
  const [selectedKabForReviews, setSelectedKabForReviews] = useState<Kabadiwala | null>(null);
  const [selectedKabForCall, setSelectedKabForCall] = useState<Kabadiwala | null>(null);

  const filtered = kabadiwalas.filter(k => {
    if (filterMode === 'available' && k.availability !== 'Available') return false;
    if (selectedCategory !== 'all' && !k.scrapCategories.includes(selectedCategory as any)) return false;
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      k.name.toLowerCase().includes(q) ||
      k.serviceArea.toLowerCase().includes(q) ||
      k.scrapCategories.some(c => c.toLowerCase().includes(q))
    );
  }).sort((a, b) => {
    if (filterMode === 'nearest') return a.distanceKm - b.distanceKm;
    if (filterMode === 'rated') return b.rating - a.rating;
    return 0;
  });

  const handleBookWithCollector = (kabadiwala: Kabadiwala) => {
    setActiveTab('sell');
  };

  return (
    <div className="space-y-5 pb-24 animate-in fade-in duration-200">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
              Local Network Directory
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
              Find Nearby Kabadiwala 📍
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Verified local scrap collectors with calibrated digital scales in your area.
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 self-start sm:self-auto">
            🟢 {kabadiwalas.filter(k => k.availability === 'Available').length} Collectors Online Now
          </span>
        </div>

        {/* Search & Category Filter */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, area (e.g. Jaipur Road)..."
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {['all', 'Plastic', 'Paper', 'Metal', 'E-waste'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat === 'all' ? 'All Types' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Quick sort filters */}
        <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
              filterMode === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterMode('nearest')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
              filterMode === 'nearest' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Nearest First (0.8–2.5 km) 📍
          </button>
          <button
            onClick={() => setFilterMode('rated')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
              filterMode === 'rated' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Top Rated (4.8+ ⭐)
          </button>
          <button
            onClick={() => setFilterMode('available')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
              filterMode === 'available' ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Available Now 🟢
          </button>
        </div>
      </div>

      {/* Kabadiwala Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((kab) => (
          <div
            key={kab.id}
            className="bg-white rounded-3xl p-5 border border-slate-200 hover:border-emerald-300 shadow-xs hover:shadow-md transition space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-3.5">
                <img
                  src={kab.profilePhoto}
                  alt={kab.name}
                  className="w-16 h-16 rounded-2xl object-cover ring-2 ring-emerald-100 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold text-slate-900 truncate">
                      {kab.name}
                    </h3>
                    <button
                      onClick={() => setSelectedKabForReviews(kab)}
                      className="flex items-center gap-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-lg text-xs font-bold transition cursor-pointer"
                      title="Read Customer Reviews & Ratings"
                    >
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span>{kab.rating}</span>
                      <span className="text-[10px] text-amber-700 font-normal">({kab.totalReviews || 120})</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span className="font-bold text-emerald-800 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      {kab.distanceKm} km away
                    </span>
                    <span>•</span>
                    <span className="truncate">{kab.serviceArea}</span>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Benchmark Rate:</span>
                    <strong className="text-slate-900">{kab.estimatedRate}</strong>
                  </div>
                </div>
              </div>

              {/* Accepted categories badges */}
              <div className="mt-3 pt-3 border-t border-slate-100">
                <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider mb-1">
                  Accepts Categories
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {kab.scrapCategories.map((c) => (
                    <span key={c} className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedKabForReviews(kab)}
                className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 transition"
                title="Reviews"
              >
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="hidden sm:inline">Reviews</span>
              </button>

              <button
                onClick={() => setSelectedKabForCall(kab)}
                className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </button>

              <button
                onClick={() => handleBookWithCollector(kab)}
                className="flex-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 transition"
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Request Pickup</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Collector Reviews Modal */}
      <CollectorReviewsModal
        isOpen={!!selectedKabForReviews}
        onClose={() => setSelectedKabForReviews(null)}
        kabadiwala={selectedKabForReviews}
      />

      {/* Simulated Voice Call Modal */}
      {selectedKabForCall && (
        <SimulatedCallModal
          isOpen={!!selectedKabForCall}
          onClose={() => setSelectedKabForCall(null)}
          callerName={selectedKabForCall.name}
          callerRole="Registered Scrap Collector"
          phoneNumber={selectedKabForCall.contact || '+91 98290 12345'}
          avatar={selectedKabForCall.profilePhoto}
        />
      )}
    </div>
  );
};
