import { CheckCircle2, Send, ShieldAlert, Star } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useStore } from '../context/StoreContext';
import { submitPublicReview } from '../lib/storeApi';

export function ReviewsPage() {
  const { reviews, config } = useStore();
  const [name, setName] = useState('');
  const [dealTag, setDealTag] = useState('');
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  if (config.reviewsEnabled === false) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="card-glass rounded-2xl p-10">
          <ShieldAlert className="mx-auto h-9 w-9 text-amber-300" />
          <h1 className="mt-3 font-head text-2xl font-black text-white">
            Customer Reviews Paused
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            The Reviews section is currently disabled by the Store Owner. Please check our{' '}
            <span className="font-semibold text-cyan-300">Deal Proofs</span> page or message the
            owner directly on Telegram.
          </p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    setFeedback(null);

    const res = await submitPublicReview({
      customer_name: name,
      rating,
      deal_tag: dealTag || 'Verified Buyer',
      message,
    });

    setSubmitting(false);
    if (res.ok) {
      setName('');
      setDealTag('');
      setMessage('');
      setRating(5);
      setFeedback({
        type: 'ok',
        text: 'Thank you! Your feedback has been submitted and will appear once approved by the owner.',
      });
    } else {
      setFeedback({
        type: 'err',
        text: res.error || 'Could not submit review right now.',
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-3">
        {/* Left: Reviews List */}
        <div className="lg:col-span-2">
          <div className="text-xs font-bold tracking-widest text-amber-300 uppercase">
            Customer Feedback
          </div>
          <h1 className="mt-1 font-head text-3xl font-black text-white">
            Verified Buyer & Seller Reviews
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            All reviews are moderated by the owner before publishing to prevent spam and protect
            customer privacy.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {reviews.map((rev) => (
              <div key={rev.id} className="card-glass rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">“{rev.message}”</p>
                <div className="mt-4 border-t border-white/10 pt-3">
                  <div className="text-sm font-bold text-white">{rev.customer_name}</div>
                  <div className="text-xs text-cyan-300">{rev.deal_tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Submit Feedback Form */}
        <div>
          <form onSubmit={handleSubmit} className="card-glass sticky top-24 rounded-2xl p-6">
            <h2 className="font-head text-lg font-bold text-white">Leave Your Feedback</h2>
            <p className="mt-1 text-xs text-slate-400">
              Completed a deal with us? Share your experience.
            </p>

            <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-[11px] text-amber-200">
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldAlert className="h-3.5 w-3.5" /> Privacy Reminder
              </div>
              Do not include phone numbers, UPI IDs, or passwords in your review.
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-300">Your Name / IGN *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Sharma"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300">Deal Type / ID</label>
                <input
                  type="text"
                  value={dealTag}
                  onChange={(e) => setDealTag(e.target.value)}
                  placeholder="e.g. Bought SP-001 or Sold ID"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300">Rating</label>
                <div className="mt-1 flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      className="rounded-lg border border-white/10 bg-[#090B12] p-2 hover:border-amber-400/50"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          n <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300">Your Experience *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How was the handover speed and owner support?"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  className={`rounded-xl p-3 text-xs font-medium ${
                    feedback.type === 'ok'
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                      : 'bg-rose-500/15 text-rose-300 border border-rose-400/30'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] py-2.5 text-sm font-bold text-black transition hover:brightness-110 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
