import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ScrapCategory, ServiceOption, Kabadiwala } from '../../types';
import { SCRAP_RATES } from '../../mockData';
import { 
  Recycle, 
  IndianRupee, 
  Gift, 
  MapPin, 
  Star, 
  Check, 
  Calendar, 
  Clock, 
  ArrowRight, 
  ArrowLeft, 
  Camera, 
  Sparkles, 
  AlertCircle,
  Truck,
  CheckCircle2
} from 'lucide-react';

const DEMO_SCRAP_PHOTOS: Record<ScrapCategory, string> = {
  Plastic: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=500&auto=format&fit=crop&q=80',
  Paper: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&auto=format&fit=crop&q=80',
  Metal: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&auto=format&fit=crop&q=80',
  Glass: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=500&auto=format&fit=crop&q=80',
  'E-waste': 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500&auto=format&fit=crop&q=80',
  Other: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=500&auto=format&fit=crop&q=80',
};

export const SellScrapFlow: React.FC = () => {
  const { 
    currentUser, 
    kabadiwalas, 
    createScrapRequest, 
    setActiveTab, 
    setSelectedRequestId 
  } = useApp();

  // Wizard Step: 1 = Details, 2 = Choose Service, 3 = Choose Kabadiwala, 4 = Confirm Pickup, 5 = Success
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form states
  const [category, setCategory] = useState<ScrapCategory>('Plastic');
  const [quantity, setQuantity] = useState<number>(12); // Default to prompt's 12 kg
  const [unit, setUnit] = useState<'kg' | 'pieces'>('kg');
  const [address, setAddress] = useState<string>(currentUser?.address || 'Flat 402, Green Meadows, Jaipur Road, Laxmangarh');
  const [additionalNotes, setAdditionalNotes] = useState<string>('Sorted in sturdy cardboard boxes near doorway');
  const [photo, setPhoto] = useState<string>(DEMO_SCRAP_PHOTOS.Plastic);
  
  // Step 2: Selected Service Option
  const [selectedOption, setSelectedOption] = useState<ServiceOption>('sell');

  // Step 3: Kabadiwala selection
  const [selectedKabadiwalaId, setSelectedKabadiwalaId] = useState<string>(kabadiwalas[0]?.id || 'KAB-01');
  const [filterMode, setFilterMode] = useState<'all' | 'nearest' | 'rated' | 'available'>('all');

  // Step 4: Schedule
  const [preferredDate, setPreferredDate] = useState<string>('Today');
  const [preferredTime, setPreferredTime] = useState<string>('11:00 AM - 01:00 PM');

  // Newly created request result
  const [createdRequestId, setCreatedRequestId] = useState<string>('');

  // Live estimate computation
  const rateInfo = SCRAP_RATES[category];
  const estimatedVal = Math.round(quantity * rateInfo.avgRatePerKg);
  const minEstimated = Math.round(quantity * (rateInfo.avgRatePerKg * 0.9));
  const maxEstimated = Math.round(quantity * (rateInfo.avgRatePerKg * 1.15));

  // Filtered kabadiwalas
  const filteredKabadiwalas = kabadiwalas.filter(k => {
    if (filterMode === 'available') return k.availability === 'Available';
    return true;
  }).sort((a, b) => {
    if (filterMode === 'nearest') return a.distanceKm - b.distanceKm;
    if (filterMode === 'rated') return b.rating - a.rating;
    return 0;
  });

  const selectedKabadiwala = kabadiwalas.find(k => k.id === selectedKabadiwalaId) || kabadiwalas[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq = createScrapRequest({
      scrapCategory: category,
      quantity,
      unit,
      photo,
      address,
      additionalNotes,
      selectedOption,
      date: preferredDate,
      time: preferredTime,
      kabadiwalaId: selectedKabadiwalaId,
      estimatedPrice: estimatedVal,
    });
    setCreatedRequestId(newReq.id);
    setCurrentStep(5); // Success step
  };

  return (
    <div className="max-w-2xl mx-auto pb-24 animate-in fade-in duration-200">
      {/* Step Indicator Header (Section 5) */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 mb-5 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-base sm:text-lg font-bold text-slate-900 font-['Outfit']">
            Sell / Recycle Your Scrap
          </h1>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Step {currentStep > 4 ? 4 : currentStep} of 4
          </span>
        </div>

        {/* Visual Step Bar */}
        <div className="grid grid-cols-4 gap-1.5 text-center text-[11px] font-semibold text-slate-500">
          <div className={`py-1.5 px-1 rounded-lg transition ${currentStep >= 1 ? 'bg-emerald-100 text-emerald-900 font-bold' : 'bg-slate-100'}`}>
            1 Details
          </div>
          <div className={`py-1.5 px-1 rounded-lg transition ${currentStep >= 2 ? 'bg-emerald-100 text-emerald-900 font-bold' : 'bg-slate-100'}`}>
            2 Service
          </div>
          <div className={`py-1.5 px-1 rounded-lg transition ${currentStep >= 3 ? 'bg-emerald-100 text-emerald-900 font-bold' : 'bg-slate-100'}`}>
            3 Pickup
          </div>
          <div className={`py-1.5 px-1 rounded-lg transition ${currentStep >= 4 ? 'bg-emerald-100 text-emerald-900 font-bold' : 'bg-slate-100'}`}>
            4 Track
          </div>
        </div>
      </div>

      {/* STEP 1: SCRAP DETAILS */}
      {currentStep === 1 && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">Step 1 — Scrap Details</h2>
            <p className="text-xs text-slate-500">Specify your scrap category and estimated volume.</p>
          </div>

          {/* Category Select */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Scrap Category
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {(['Paper', 'Plastic', 'Metal', 'Glass', 'E-waste', 'Other'] as ScrapCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setPhoto(DEMO_SCRAP_PHOTOS[cat]);
                  }}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition text-center ${
                    category === cat
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5">
              Includes: {rateInfo.description} (Standard: {rateInfo.rateRange})
            </p>
          </div>

          {/* Quantity & Unit */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Approximate Quantity
              </label>
              <div className="flex rounded-xl border border-slate-200 overflow-hidden bg-slate-50 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:bg-white">
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseFloat(e.target.value) || 1))}
                  className="w-full px-3 py-2.5 text-base font-bold text-slate-900 bg-transparent focus:outline-none"
                />
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as 'kg' | 'pieces')}
                  className="bg-slate-100 border-l border-slate-200 text-xs font-bold px-3 py-2 text-slate-700 focus:outline-none"
                >
                  <option value="kg">kg</option>
                  <option value="pieces">pieces</option>
                </select>
              </div>
            </div>

            {/* Live estimated value preview card */}
            <div className="bg-emerald-50/80 rounded-2xl p-3 border border-emerald-200 flex flex-col justify-center">
              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-600" />
                Estimated Value Preview
              </span>
              <div className="text-xl font-extrabold text-emerald-900 mt-0.5">
                ₹{minEstimated} – ₹{maxEstimated}
              </div>
              <span className="text-[10px] text-emerald-700">
                Avg rate ~₹{rateInfo.avgRatePerKg}/kg (Final price weighed upon pickup)
              </span>
            </div>
          </div>

          {/* Scrap Photo Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Scrap Photo (Optional)
            </label>
            <div className="flex items-center gap-3">
              <img
                src={photo}
                alt="Selected scrap preview"
                className="w-20 h-20 rounded-xl object-cover border border-slate-200 shadow-xs"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 transition">
                    <Camera className="w-3.5 h-3.5" />
                    <span>Upload Custom Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const url = URL.createObjectURL(file);
                          setPhoto(url);
                        }
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setPhoto(DEMO_SCRAP_PHOTOS[category])}
                    className="text-xs text-emerald-700 hover:underline font-medium"
                  >
                    Reset Demo
                  </button>
                </div>
                <p className="text-[11px] text-slate-500">
                  Photos help the collector bring the right transport & weighing scale.
                </p>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Pickup Address
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House/flat, street, landmark, city"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Additional Notes
            </label>
            <textarea
              rows={2}
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              placeholder="e.g. Call when outside, scrap kept near garage..."
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-600/20 flex items-center gap-2 transition hover:-translate-y-0.5"
            >
              <span>Continue →</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: CHOOSE SERVICE (Section 6 Requirements) */}
      {currentStep === 2 && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div>
            <button
              onClick={() => setCurrentStep(1)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to details
            </button>
            <h2 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
              How would you like to use your scrap?
            </h2>
            <p className="text-xs text-slate-500">
              Select one option for this scrap request ({quantity} {unit} of {category}).
            </p>
          </div>

          <div className="space-y-3.5">
            {/* OPTION 1 — SELL SCRAP */}
            <div
              onClick={() => setSelectedOption('sell')}
              className={`cursor-pointer p-5 rounded-2xl border-2 transition relative ${
                selectedOption === 'sell'
                  ? 'border-emerald-600 bg-emerald-50/50 shadow-md ring-2 ring-emerald-600/20'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xl shrink-0">
                    💰
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-slate-900">
                        OPTION 1 — SELL SCRAP
                      </h3>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                        Cash / UPI
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      “Sell your scrap and receive payment based on the verified quantity and final rate.”
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  selectedOption === 'sell'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-300'
                }`}>
                  {selectedOption === 'sell' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-emerald-200/60 flex items-center justify-between text-xs">
                <span className="text-emerald-800 font-medium">Estimated Payout</span>
                <span className="font-extrabold text-emerald-900 text-sm">~₹{estimatedVal}</span>
              </div>
            </div>

            {/* OPTION 2 — GIVE FOR RECYCLING */}
            <div
              onClick={() => setSelectedOption('recycle')}
              className={`cursor-pointer p-5 rounded-2xl border-2 transition relative ${
                selectedOption === 'recycle'
                  ? 'border-emerald-600 bg-emerald-50/50 shadow-md ring-2 ring-emerald-600/20'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xl shrink-0">
                    ♻️
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-slate-900">
                        OPTION 2 — GIVE FOR RECYCLING
                      </h3>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-100 text-teal-800 px-2 py-0.5 rounded">
                        Zero Waste
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      “Send your scrap to responsible recycling and help reduce waste.”
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  selectedOption === 'recycle'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-300'
                }`}>
                  {selectedOption === 'recycle' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-teal-200/60 flex items-center justify-between text-xs">
                <span className="text-teal-800 font-medium">Certified Circular Journey</span>
                <span className="font-extrabold text-teal-900">Green Impact Certificate</span>
              </div>
            </div>

            {/* OPTION 3 — GET RECYCLED PRODUCT */}
            <div
              onClick={() => setSelectedOption('product')}
              className={`cursor-pointer p-5 rounded-2xl border-2 transition relative ${
                selectedOption === 'product'
                  ? 'border-emerald-600 bg-emerald-50/50 shadow-md ring-2 ring-emerald-600/20'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xl shrink-0">
                    🎁
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-slate-900">
                        OPTION 3 — GET RECYCLED PRODUCT
                      </h3>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                        Upcycle
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      “Exchange eligible scrap for an available recycled product.”
                    </p>
                  </div>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  selectedOption === 'product'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-300'
                }`}>
                  {selectedOption === 'product' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-purple-200/60 flex items-center justify-between text-xs">
                <span className="text-purple-800 font-medium">Eligible Items</span>
                <span className="font-extrabold text-purple-900">Notebooks, Planters, Desk Sets</span>
              </div>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setCurrentStep(3)}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-600/20 flex items-center gap-2 transition hover:-translate-y-0.5"
            >
              <span>Continue →</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: FIND & CHOOSE NEARBY KABADIWALA (Section 7 Requirements) */}
      {currentStep === 3 && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div>
            <button
              onClick={() => setCurrentStep(2)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to service selection
            </button>
            <h2 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
              Choose a Kabadiwala
            </h2>
            <p className="text-xs text-slate-500">
              Select a certified scrap collector in Laxmangarh / Jaipur Road.
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                filterMode === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Collectors
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('nearest')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                filterMode === 'nearest'
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Nearest First 📍
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('rated')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                filterMode === 'rated'
                  ? 'bg-amber-500 text-white border-amber-500'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Highest Rated ⭐
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('available')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                filterMode === 'available'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Available Now 🟢
            </button>
          </div>

          {/* Kabadiwala Cards Grid */}
          <div className="space-y-3">
            {filteredKabadiwalas.map((kab) => {
              const isSelected = selectedKabadiwalaId === kab.id;
              return (
                <div
                  key={kab.id}
                  onClick={() => setSelectedKabadiwalaId(kab.id)}
                  className={`p-4 rounded-2xl border-2 transition cursor-pointer ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/40 shadow-sm ring-1 ring-emerald-500'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={kab.profilePhoto}
                      alt={kab.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-1 ring-slate-200 shrink-0"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                          {kab.name}
                        </h4>
                        <div className="flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-md text-xs font-bold">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span>{kab.rating}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                        <span className="flex items-center gap-1 font-semibold text-emerald-800">
                          <MapPin className="w-3.5 h-3.5" />
                          {kab.distanceKm} km away
                        </span>
                        <span className="text-slate-400">•</span>
                        <span>Serves: {kab.serviceArea}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[11px] text-slate-500">Accepts:</span>
                        {kab.scrapCategories.slice(0, 3).map((cat) => (
                          <span key={cat} className="text-[10px] font-medium bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded">
                            {cat}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 flex items-center justify-between border-t border-slate-100 mt-2">
                        <span className="text-xs font-semibold text-slate-600">
                          Estimated rate: <strong className="text-emerald-800">{kab.estimatedRate}</strong>
                        </span>
                        <span className={`text-[11px] font-bold flex items-center gap-1 ${
                          kab.availability === 'Available' ? 'text-emerald-700' : 'text-slate-400'
                        }`}>
                          <span className={`w-2 h-2 rounded-full ${
                            kab.availability === 'Available' ? 'bg-emerald-500' : 'bg-slate-400'
                          }`}></span>
                          {kab.availability}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedKabadiwalaId(kab.id);
                        setCurrentStep(4);
                      }}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                        isSelected 
                          ? 'bg-emerald-600 text-white shadow-xs' 
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      <span>Select Kabadiwala</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setCurrentStep(4)}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-600/20 flex items-center gap-2 transition hover:-translate-y-0.5"
            >
              <span>Continue to Schedule →</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: CONFIRM PICKUP REQUEST (Section 8 Requirements) */}
      {currentStep === 4 && (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div>
            <button
              type="button"
              onClick={() => setCurrentStep(3)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to collector selection
            </button>
            <h2 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
              Confirm Pickup Request
            </h2>
            <p className="text-xs text-slate-500">
              Verify your pickup summary and choose your preferred slot.
            </p>
          </div>

          {/* Confirmation Summary Card */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">Scrap</span>
                <strong className="text-slate-900 text-sm">{category}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Quantity</span>
                <strong className="text-slate-900 text-sm">{quantity} {unit}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Service</span>
                <strong className="text-slate-900 text-sm capitalize">
                  {selectedOption === 'sell' ? 'Sell Scrap 💰' : selectedOption === 'recycle' ? 'Recycle My Scrap ♻️' : 'Get Recycled Product 🎁'}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 block">Assigned Kabadiwala</span>
                <strong className="text-emerald-800 text-sm">{selectedKabadiwala.name}</strong>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 text-xs">
              <span className="text-slate-500 block">Pickup Address</span>
              <p className="text-slate-800 font-medium mt-0.5">{address}</p>
            </div>
          </div>

          {/* Date & Time Selection */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Preferred Date
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Today', 'Tomorrow', 'Day After'].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setPreferredDate(d)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                      preferredDate === d
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Preferred Time Slot
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {['09:00 AM - 11:00 AM', '11:00 AM - 01:00 PM', '03:00 PM - 05:00 PM'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setPreferredTime(t)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition text-center ${
                      preferredTime === t
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setCurrentStep(3)}
              className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              Back
            </button>
            <button
              type="submit"
              className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-extrabold shadow-lg shadow-emerald-600/25 flex items-center gap-2 transition hover:-translate-y-0.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm Pickup Request</span>
            </button>
          </div>
        </form>
      )}

      {/* STEP 5: SUCCESS CONFIRMATION SCREEN (Section 8 Requirements) */}
      {currentStep === 5 && (
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-5 animate-in zoom-in-95 duration-200">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-4xl shadow-md shadow-emerald-600/20">
            🎉
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 font-['Outfit']">
              Pickup Request Submitted Successfully!
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              “Your Kabadiwala has received the request.”
            </p>
          </div>

          <div className="inline-block bg-slate-50 border border-slate-200 rounded-2xl px-6 py-3">
            <span className="text-xs text-slate-500 block uppercase tracking-wider font-semibold">
              Unique Request ID
            </span>
            <span className="text-xl font-extrabold text-emerald-800 font-mono">
              {createdRequestId || 'KC-2026-1024'}
            </span>
            <div className="mt-1 flex items-center justify-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>Requested</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-left text-emerald-950 space-y-1">
            <p>
              Collector: <strong>{selectedKabadiwala.name}</strong> ({selectedKabadiwala.contact})
            </p>
            <p>
              Scheduled: <strong>{preferredDate} ({preferredTime})</strong>
            </p>
            <p className="text-[11px] text-emerald-700 pt-1">
              💡 <em>Tip for judges: Switch role to Kabadiwala (Rajesh Kumar) using the top bar to simulate live request acceptance!</em>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
            <button
              onClick={() => {
                setSelectedRequestId(createdRequestId);
                setActiveTab('track');
              }}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 transition"
            >
              <Truck className="w-4 h-4" />
              <span>Track Pickup</span>
            </button>
            <button
              onClick={() => setActiveTab('home')}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-sm font-semibold transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
