import React from 'react';
import { X, Award, CheckCircle2, ArrowRight, RefreshCw, UserCheck, ShieldCheck } from 'lucide-react';

interface DemoGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchCustomer: () => void;
  onSwitchKabadiwala: () => void;
}

export const DemoGuideModal: React.FC<DemoGuideModalProps> = ({
  isOpen,
  onClose,
  onSwitchCustomer,
  onSwitchKabadiwala,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-emerald-100 p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              SIH Presentation Mode
            </span>
            <h2 className="text-xl font-bold text-slate-900">Judge Walkthrough Guide</h2>
          </div>
        </div>

        <p className="text-sm text-slate-600 mb-6">
          Follow this 3-minute seamless live journey during your Smart India Hackathon evaluation to demonstrate the complete circular economy ecosystem:
        </p>

        <div className="space-y-4">
          {/* Step 1 */}
          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">Stage 1: Customer Booking</span>
              <button
                onClick={() => {
                  onSwitchCustomer();
                  onClose();
                }}
                className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1"
              >
                Switch to Customer <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <h4 className="font-semibold text-slate-900 text-sm">Sell 12 kg Plastic to Rajesh Kumar</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Click <strong>"Sell Scrap"</strong> on the home dashboard. Choose <strong>Plastic (12 kg)</strong>, pick <strong>"Sell Scrap 💰"</strong>, select nearby Kabadiwala <strong>Rajesh Kumar</strong>, and submit. Notice the instant generation of Request ID <strong>KC-2026-1024</strong>!
            </p>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-purple-800 uppercase tracking-wide">Stage 2: Kabadiwala Field App</span>
              <button
                onClick={() => {
                  onSwitchKabadiwala();
                  onClose();
                }}
                className="text-xs font-semibold text-purple-700 hover:underline flex items-center gap-1"
              >
                Switch to Rajesh Kumar <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <h4 className="font-semibold text-slate-900 text-sm">Accept, Dispatch & Digital Weighing</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Switch role to Kabadiwala. Under <strong>"Requests"</strong>, view Priya Sharma's pickup. Click <strong>"Accept"</strong> → <strong>"On the Way"</strong> → <strong>"Picked Up"</strong>. Enter verified weight (10.5 kg) and finish verification!
            </p>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-sky-800 uppercase tracking-wide">Stage 3: Verification & Instant Payment</span>
              <button
                onClick={() => {
                  onSwitchCustomer();
                  onClose();
                }}
                className="text-xs font-semibold text-sky-700 hover:underline flex items-center gap-1"
              >
                View Customer Tracker <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <h4 className="font-semibold text-slate-900 text-sm">Scrap Verification & Demo Payment</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Switch back to Customer. Click <strong>"Track Pickup"</strong> to see live stage completion. Open <strong>Scrap Verification</strong> (Estimated 12kg vs Verified 10.5kg → Final Amount ₹231) and click <strong>"Process Demo Payment"</strong> for instant UPI receipt!
            </p>
          </div>

          {/* Step 4 */}
          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wide">Stage 4: Circular Sustainability & Marketplace</span>
            <h4 className="font-semibold text-slate-900 text-sm mt-1">Responsible Recycling & Recycled Product Exchange</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Show the <strong>"Your Recycling Journey ♻️"</strong> screen with carbon offsets, or click <strong>"Get Recycled Product 🎁"</strong> to show how households can directly exchange paper & plastic scrap for upcycled notebooks, planters, and desk organizers.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Real-time local state engine with Glide data relational model</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition"
          >
            Got It, Start Demo
          </button>
        </div>
      </div>
    </div>
  );
};
