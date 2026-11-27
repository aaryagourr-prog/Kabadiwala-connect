import React, { useState } from 'react';
import { X, TrendingUp, CheckCircle2, IndianRupee } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export const RateManagementModal: React.FC<Props> = ({ onClose }) => {
  const [rates, setRates] = useState<Record<string, number>>({
    Paper: 14,
    Plastic: 22,
    'Iron / Metal': 38,
    'Copper / Brass': 420,
    'E-waste': 65,
    Glass: 4,
  });

  const [savedToast, setSavedToast] = useState(false);

  const handleUpdateRate = (cat: string, val: number) => {
    setRates(prev => ({ ...prev, [cat]: val }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">
                Partner Pricing (Section 21)
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 font-['Outfit']">
                Update Scrap Rates
              </h3>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            Set your current purchase rates per kg. These rates are published to customers searching nearby collectors.
          </p>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {Object.entries(rates).map(([category, rate]) => (
              <div
                key={category}
                className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <span className="text-xs font-bold text-slate-800">{category}</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-500">₹</span>
                  <input
                    type="number"
                    min="1"
                    value={rate}
                    onChange={(e) => handleUpdateRate(category, parseInt(e.target.value) || 0)}
                    className="w-20 px-2.5 py-1 bg-white border border-slate-300 rounded-lg text-xs font-extrabold text-slate-900 text-right focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <span className="text-xs text-slate-500">/kg</span>
                </div>
              </div>
            ))}
          </div>

          {savedToast && (
            <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs font-bold text-emerald-800 text-center flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Rates updated & published successfully!</span>
            </div>
          )}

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
              className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-extrabold shadow-md shadow-amber-600/20 flex items-center gap-1.5 transition"
            >
              <span>Update Rates</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
