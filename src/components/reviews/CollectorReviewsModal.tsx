import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Star, ShieldCheck, ThumbsUp, X, MessageSquarePlus, CheckCircle2 } from 'lucide-react';
import { Kabadiwala } from '../../types';
import { WriteReviewModal } from './WriteReviewModal';

interface CollectorReviewsModalProps {
  kabadiwala: Kabadiwala | null;
  isOpen: boolean;
  onClose: () => void;
  allowWriteReview?: boolean;
  requestId?: string;
}

export const CollectorReviewsModal: React.FC<CollectorReviewsModalProps> = ({
  kabadiwala,
  isOpen,
  onClose,
  allowWriteReview = true,
  requestId,
}) => {
  const { getReviewsForKabadiwala, t } = useApp();
  const [isWriteOpen, setIsWriteOpen] = useState(false);

  if (!isOpen || !kabadiwala) return null;

  const reviews = getReviewsForKabadiwala(kabadiwala.id);
  const totalCount = reviews.length > 0 ? reviews.length : kabadiwala.totalReviews;
  const ratingScore = kabadiwala.rating;

  // Star breakdown
  const starCounts = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => r.rating === stars).length;
    const percentage = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : stars === 5 ? 85 : stars === 4 ? 12 : 3;
    return { stars, count, percentage };
  });

  return (
    <>
      <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
        <div className="bg-white rounded-3xl w-full max-w-lg max-h-[88vh] border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
            <div className="flex items-center gap-3">
              <img
                src={kabadiwala.photo}
                alt={kabadiwala.name}
                className="w-12 h-12 rounded-2xl object-cover border border-emerald-300 shadow-xs"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-slate-900 text-base">{kabadiwala.name}</h3>
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    Verified
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {kabadiwala.vehicle} • {kabadiwala.area}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-200/60 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Rating Summary Bar */}
          <div className="p-4 sm:p-5 bg-gradient-to-br from-emerald-50/60 to-white border-b border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-4 text-center sm:text-left flex flex-col items-center sm:items-start">
                <div className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-baseline gap-1">
                  <span>{ratingScore.toFixed(1)}</span>
                  <span className="text-lg font-normal text-slate-400">/ 5</span>
                </div>
                <div className="flex items-center gap-1 mt-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-4 h-4 ${
                        s <= Math.round(ratingScore) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-500 font-medium mt-1">
                  Based on {totalCount} verified pickups
                </p>
              </div>

              <div className="sm:col-span-8 space-y-1.5">
                {starCounts.map(({ stars, percentage }) => (
                  <div key={stars} className="flex items-center gap-2 text-xs">
                    <span className="w-6 font-semibold text-slate-600 text-right">{stars}★</span>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="w-8 text-[11px] text-slate-400 text-right">{percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quality Badges */}
            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-100">
              <span className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Certified Digital Scale
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                On-Time Guarantee
              </span>
              <span className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Instant UPI Payouts
              </span>
            </div>
          </div>

          {/* Review List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-slate-50/40">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Customer Feedback ({reviews.length})
              </h4>
              {allowWriteReview && (
                <button
                  onClick={() => setIsWriteOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-200 transition"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>{t('writeReviewBtn')}</span>
                </button>
              )}
            </div>

            {reviews.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <p className="text-sm">No reviews yet for this collector.</p>
                <p className="text-xs mt-1">Be the first to leave feedback!</p>
              </div>
            ) : (
              reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={rev.customerAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                        alt={rev.customerName}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h5 className="text-xs font-bold text-slate-900">{rev.customerName}</h5>
                          {rev.scrapCategory && (
                            <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                              {rev.scrapCategory}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-slate-400">{rev.date}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3.5 h-3.5 ${
                            star <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-normal">
                    {rev.comment}
                  </p>

                  {rev.tags && rev.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {rev.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-medium bg-emerald-50 text-emerald-800 border border-emerald-200/60 px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-3 bg-white border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              Verified by Smart India Hackathon Prototype Engine
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Write Review Dialog */}
      <WriteReviewModal
        isOpen={isWriteOpen}
        onClose={() => setIsWriteOpen(false)}
        kabadiwalaId={kabadiwala.id}
        kabadiwalaName={kabadiwala.name}
        requestId={requestId}
      />
    </>
  );
};
