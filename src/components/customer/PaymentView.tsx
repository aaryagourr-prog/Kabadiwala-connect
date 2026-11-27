import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  IndianRupee, 
  CheckCircle2, 
  Sparkles, 
  ArrowLeft, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  ShieldCheck, 
  RefreshCw, 
  Download,
  Share2
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

export const PaymentView: React.FC = () => {
  const { 
    selectedRequestId, 
    getRequestById, 
    getPaymentForRequest, 
    processPayment, 
    setActiveTab, 
    scrapRequests 
  } = useApp();

  const req = (selectedRequestId ? getRequestById(selectedRequestId) : null) || scrapRequests[0];
  const payment = req ? getPaymentForRequest(req.id) : null;

  const [selectedMethod, setSelectedMethod] = useState<string>('UPI (Instant PhonePe / GPay)');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(payment?.paymentStatus === 'Paid');

  if (!req) {
    return (
      <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-slate-900">No Request Selected</h3>
        <button
          onClick={() => setActiveTab('requests')}
          className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
        >
          Back to Requests
        </button>
      </div>
    );
  }

  const finalAmount = req.finalPrice || 231;
  const finalQty = req.verifiedQuantity || 10.5;
  const isPaid = payment?.paymentStatus === 'Paid';

  const handleProcessPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      processPayment(req.id, selectedMethod);
      setIsProcessing(false);
      setShowSuccessToast(true);
    }, 900);
  };

  return (
    <div className="max-w-xl mx-auto space-y-5 pb-24 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-2">
        <button
          onClick={() => setActiveTab('verification')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-1"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Verification
        </button>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Settlement & Payout
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-['Outfit']">
              Payment
            </h1>
            <p className="text-xs text-slate-500">
              Request #{req.id} • Collector: {req.kabadiwalaName}
            </p>
          </div>
          <StatusBadge status={isPaid ? 'Paid' : isProcessing ? 'Processing' : 'Pending'} size="md" />
        </div>
      </div>

      {/* Main Payment Card (Section 11 Requirements) */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
        {/* Summary Block */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Scrap</span>
            <strong className="text-slate-900 font-bold">{req.scrapCategory}</strong>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Final Quantity</span>
            <strong className="text-slate-900 font-bold">{finalQty} {req.unit}</strong>
          </div>
          <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200">
            <span className="text-slate-700 font-semibold">Final Amount</span>
            <strong className="text-xl font-extrabold text-emerald-800 font-['Outfit']">
              ₹{finalAmount}
            </strong>
          </div>
          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-500">Payment Status</span>
            <span className={`font-bold flex items-center gap-1 ${
              isPaid ? 'text-emerald-700' : 'text-amber-700'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isPaid ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></span>
              {isPaid ? '🟢 Paid' : isProcessing ? '🔵 Processing' : '🟡 Pending'}
            </span>
          </div>
        </div>

        {/* SUCCESS CONFIRMATION STATE (Section 11) */}
        {isPaid ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-center space-y-3 animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-md shadow-emerald-600/20">
              🎉
            </div>
            <h3 className="text-xl font-extrabold text-emerald-950 font-['Outfit']">
              Payment Completed 🎉
            </h3>
            <p className="text-sm font-semibold text-emerald-800">
              “₹{finalAmount} has been marked as paid.”
            </p>
            <div className="p-3 bg-white/80 rounded-xl text-xs text-slate-600 font-mono inline-block">
              Txn Ref: {payment?.transactionRef || 'UPI/984210491/SUCCESS'} • Today
            </div>
            <div className="pt-2 flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => alert(`Downloaded receipt for ₹${finalAmount} (Request ${req.id})`)}
                className="px-4 py-2 bg-white text-emerald-800 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs hover:bg-emerald-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Payout Slip</span>
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-xs"
              >
                Back to My Requests
              </button>
            </div>
          </div>
        ) : (
          /* Payment Method Selector & Demo Trigger */
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Preferred Payout Method
              </label>
              <div className="space-y-2">
                {[
                  { id: 'UPI (Instant PhonePe / GPay)', label: 'UPI Instant Transfer (GPay / PhonePe / Paytm)', icon: Smartphone },
                  { id: 'Direct Cash in Hand', label: 'Cash in Hand (Upon doorstep verification)', icon: Banknote },
                  { id: 'Bank Account (IMPS/NEFT)', label: 'Direct Bank Account Transfer', icon: CreditCard },
                ].map((m) => (
                  <label
                    key={m.id}
                    onClick={() => setSelectedMethod(m.id)}
                    className={`p-3 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition ${
                      selectedMethod === m.id
                        ? 'border-emerald-600 bg-emerald-50/50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <m.icon className="w-5 h-5 text-emerald-700" />
                      <span className="text-xs font-bold text-slate-800">{m.label}</span>
                    </div>
                    <input
                      type="radio"
                      name="payment_method"
                      checked={selectedMethod === m.id}
                      onChange={() => setSelectedMethod(m.id)}
                      className="accent-emerald-600 w-4 h-4"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900">
              💡 <strong>SIH College Prototype:</strong> Click below to simulate the instant payout without real gateway credentials.
            </div>

            <button
              onClick={handleProcessPayment}
              disabled={isProcessing}
              className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-75 text-white rounded-xl font-extrabold text-sm shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition hover:-translate-y-0.5 active:translate-y-0"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Processing Demo Payment...</span>
                </>
              ) : (
                <>
                  <IndianRupee className="w-4 h-4" />
                  <span>Process Demo Payment</span>
                </>
              )}
            </button>
          </div>
        )}

        <div className="pt-2 flex items-center justify-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Secured with SIH Mock Gateway Simulation</span>
        </div>
      </div>
    </div>
  );
};
