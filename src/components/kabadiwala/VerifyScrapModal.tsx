import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ScrapRequest } from '../../types';
import { SCRAP_RATES } from '../../mockData';
import { Scale, CheckCircle2, IndianRupee, X, Camera, ShieldCheck } from 'lucide-react';

interface Props {
  request: ScrapRequest;
  onClose: () => void;
  onSuccess: () => void;
}

export const VerifyScrapModal: React.FC<Props> = ({ request, onClose, onSuccess }) => {
  const { verifyScrapAndComplete } = useApp();

  const defaultRate = request.scrapCategory === 'Plastic' 
    ? 22 
    : SCRAP_RATES[request.scrapCategory]?.avgRatePerKg || 18;

  // Defaults to prompt's example: 10.5 kg verified from 12 kg estimated
  const [actualQuantity, setActualQuantity] = useState<number>(
    request.quantity ? Number((request.quantity * 0.875).toFixed(1)) : 10.5
  );
  const [finalRate, setFinalRate] = useState<number>(defaultRate);
  const [condition, setCondition] = useState<'Clean Sorted' | 'Average / Mixed' | 'Needs Cleaning'>('Clean Sorted');
  const [notes, setNotes] = useState<string>('Weighed with calibrated digital Bluetooth scale. No foreign debris.');

  const calculatedFinalAmount = Math.round(actualQuantity * finalRate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyScrapAndComplete(request.id, actualQuantity, finalRate, calculatedFinalAmount);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Doorstep Scrap Verification (Section 20)
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
                Weighing & Price Entry
              </h3>
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-slate-500">Request ID:</span>
              <strong className="text-slate-900 font-mono">#{request.id}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Customer:</span>
              <strong className="text-slate-900">{request.customerName}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Service Mode:</span>
              <strong className="text-emerald-800 capitalize">
                {request.selectedOption === 'sell' ? '💰 Sell Scrap (Payout)' : request.selectedOption === 'recycle' ? '♻️ Recycling' : '🎁 Product Exchange'}
              </strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Customer's Estimated Qty:</span>
              <strong className="text-slate-700">{request.quantity} {request.unit}</strong>
            </div>
          </div>

          {/* Actual Verified Quantity & Final Rate */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Actual Verified Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                min="0.5"
                required
                value={actualQuantity}
                onChange={(e) => setActualQuantity(parseFloat(e.target.value) || 1)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-base font-extrabold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
              <span className="text-[10px] text-slate-400">Digital scale reading</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Final Agreed Rate (₹/kg)
              </label>
              <input
                type="number"
                step="1"
                min="1"
                required
                value={finalRate}
                onChange={(e) => setFinalRate(parseFloat(e.target.value) || 1)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-base font-extrabold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:bg-white"
              />
              <span className="text-[10px] text-slate-400">Standard market rate</span>
            </div>
          </div>

          {/* Auto-Calculated Final Amount Display */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-500/40 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
                Calculated Final Amount
              </span>
              <span className="text-xs text-emerald-700">
                {actualQuantity} kg × ₹{finalRate}/kg
              </span>
            </div>
            <div className="text-2xl font-black text-emerald-950 font-['Outfit']">
              ₹{calculatedFinalAmount}
            </div>
          </div>

          {/* Scrap Condition */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Scrap Quality / Condition
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Clean Sorted', 'Average / Mixed', 'Needs Cleaning'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCondition(c)}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition ${
                    condition === c
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm Verification & Send to Customer</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
