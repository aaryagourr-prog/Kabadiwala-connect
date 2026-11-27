import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Star, X, Check, Sparkles } from 'lucide-react';

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  kabadiwalaId: string;
  kabadiwalaName: string;
  requestId?: string;
}

export const WriteReviewModal: React.FC<WriteReviewModalProps> = ({
  isOpen,
  onClose,
  kabadiwalaId,
  kabadiwalaName,
  requestId,
}) => {
  const { currentUser, addReview, t, getRequestById } = useApp();

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([
    'Punctual ⏱️',
    'Digital Scale ⚖️',
    'Fair Pricing 💰',
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const req = requestId ? getRequestById(requestId) : null;

  const AVAILABLE_TAGS = [
    'Punctual ⏱️',
    'Digital Scale ⚖️',
    'Fair Pricing 💰',
    'Polite 😊',
    'Fast Pickup 🚚',
    'Eco Champion 🌿',
    'Helpful 🤝',
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      addReview({
        requestId: requestId || 'KC-2026-1024',
        kabadiwalaId,
        customerId: currentUser?.id || 'USR-CUST-01',
        customerName: currentUser?.name || 'Priya Sharma',
        customerAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        rating,
        comment: comment.trim(),
        tags: selectedTags,
        scrapCategory: req?.scrapCategory || 'Plastic',
      });

      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        setComment('');
        onClose();
      }, 1400);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl w-full max-w-md border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4 animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base font-['Outfit']">
              {t('writeReviewTitle')}
            </h3>
            <p className="text-xs text-slate-500">
              For collector: <strong className="text-emerald-800">{kabadiwalaName}</strong>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-8 text-center space-y-2 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h4 className="text-base font-extrabold text-slate-900">Thank You for Your Review!</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Your feedback helps maintain trusted, certified scrap collectors on KabadiConnect.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Interactive Stars */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-center space-y-2">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                {t('rateCollector')}
              </span>
              <div className="flex items-center justify-center gap-1.5 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = (hoverRating || rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 transform hover:scale-125 transition-transform"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          active ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <p className="text-xs font-bold text-slate-800">
                {rating === 5
                  ? 'Excellent & Honest (5/5) 🌟'
                  : rating === 4
                  ? 'Very Good Experience (4/5) 👍'
                  : rating === 3
                  ? 'Average Pickup (3/5) 👌'
                  : 'Needs Improvement'}
              </p>
            </div>

            {/* Quick Tags */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Highlights & Commendations
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_TAGS.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-xl text-xs font-semibold border transition ${
                        isSelected
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comment Text Area */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Your Review & Details
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                required
                placeholder="E.g., Arrived exactly on time, used digital scale in front of me, and transferred instant UPI payout!"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none resize-none leading-relaxed"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !comment.trim()}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white rounded-2xl font-bold text-xs shadow-md hover:shadow-emerald-900/20 transition flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Submitting Review...</span>
              ) : (
                <>
                  <span>{t('submitReviewBtn')}</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
