import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Scale, 
  CheckCircle2, 
  IndianRupee, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  Recycle, 
  Clock 
} from 'lucide-react';
import { SCRAP_RATES } from '../../mockData';

export const ScrapVerificationView: React.FC = () => {
  const { 
    selectedRequestId, 
    getRequestById, 
    setActiveTab, 
    scrapRequests 
  } = useApp();

  const req = (selectedRequestId ? getRequestById(selectedRequestId) : null) || scrapRequests[0];

  if (!req) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900">No Request Selected</h3>
        <button
          onClick={() => setActiveTab('requests')}
          className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
        >
          View Requests
        </button>
      </div>
    );
  }

  const rateInfo = SCRAP_RATES[req.scrapCategory];
  const estQty = req.estimatedQuantity || req.quantity || 12;
  const verQty = req.verifiedQuantity || 10.5; // Default to prompt's 10.5 kg
  const finalRate = req.scrapCategory === 'Plastic' ? 22 : rateInfo.avgRatePerKg;
  const finalPrice = req.finalPrice || Math.round(verQty * finalRate); // Default to prompt's ₹231

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-24 animate-in fade-in duration-200">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
        <button
          onClick={() => setActiveTab('track')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-1"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Tracking
        </button>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              On-Site Digital Scale Record
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
              Scrap Verification
            </h1>
            <p className="text-xs text-slate-500">
              Request #{req.id} • Weighed by {req.kabadiwalaName}
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>🟢 Verified</span>
          </div>
        </div>
      </div>

      {/* COMPARISON CARD: ESTIMATED VS FINAL (Section 10 Requirements) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Weight & Price Comparison
            </h2>
            <p className="text-xs text-slate-500">
              Accurate digital measurement taken at your doorstep.
            </p>
          </div>
        </div>

        {/* Detailed Grid comparison */}
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Parameter</th>
                <th className="py-3 px-4 text-slate-500">Estimated Value</th>
                <th className="py-3 px-4 text-emerald-900 bg-emerald-50/60 font-extrabold">Verified Final</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Scrap Category</td>
                <td className="py-3 px-4">{req.scrapCategory}</td>
                <td className="py-3 px-4 bg-emerald-50/30 font-bold text-emerald-900">
                  {req.scrapCategory} (Clean Sorted)
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Quantity</td>
                <td className="py-3 px-4 text-slate-500">{estQty} {req.unit}</td>
                <td className="py-3 px-4 bg-emerald-50/30 font-extrabold text-emerald-900 text-sm">
                  {verQty} {req.unit}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Rate / kg</td>
                <td className="py-3 px-4 text-slate-500">₹18–₹25 / kg</td>
                <td className="py-3 px-4 bg-emerald-50/30 font-bold text-emerald-900">
                  ₹{finalRate} / kg
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Total Price</td>
                <td className="py-3 px-4 text-slate-500">₹210–₹260</td>
                <td className="py-3 px-4 bg-emerald-50/50 font-extrabold text-emerald-900 text-base">
                  ₹{finalPrice}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Verification Status</td>
                <td className="py-3 px-4 text-slate-500">Pending Weighing</td>
                <td className="py-3 px-4 bg-emerald-50/30 font-bold text-emerald-800">
                  🟢 Verified by Collector
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* PROMINENT FINAL OUTCOME (Section 10 Requirements) */}
        {req.selectedOption === 'sell' ? (
          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-500/40 text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Verified Scrap Payout
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-950 font-['Outfit']">
              Final Amount: ₹{finalPrice}
            </div>
            <p className="text-xs text-emerald-800 max-w-sm mx-auto">
              Calculation: {verQty} kg × ₹{finalRate}/kg = <strong>₹{finalPrice}</strong>. Ready for instantaneous instant settlement.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setActiveTab('payment')}
                className="w-full sm:w-auto px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-600/20 inline-flex items-center justify-center gap-2 transition hover:-translate-y-0.5"
              >
                <IndianRupee className="w-4 h-4" />
                <span>Proceed to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-50 border-2 border-teal-500/40 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center text-2xl">
              ♻️
            </div>
            <div className="text-2xl font-extrabold text-teal-950 font-['Outfit']">
              ♻️ Recycling Confirmed
            </div>
            <p className="text-xs text-teal-800 max-w-sm mx-auto">
              Verified <strong>{verQty} kg</strong> of recyclable scrap has been securely loaded and dispatched to the certified recycling unit.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setActiveTab('recycling')}
                className="w-full sm:w-auto px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold shadow-md shadow-teal-600/20 inline-flex items-center justify-center gap-2 transition hover:-translate-y-0.5"
              >
                <Recycle className="w-4 h-4" />
                <span>Track Your Recycling Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>All weights measured using SIH-certified digital Bluetooth-enabled hanging scales.</span>
        </div>
      </div>
    </div>
  );
};
