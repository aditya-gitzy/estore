import { Calendar, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { RollingProofMarquee } from '../components/RollingProofWall';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../lib/format';
import type { ProofItem } from '../types/store';

export function ProofsPage() {
  const { proofs, config } = useStore();
  const [dealType, setDealType] = useState<string>('All');
  const [selected, setSelected] = useState<ProofItem | null>(null);

  const dealTypes = useMemo(() => {
    const set = new Set(proofs.map((p) => p.deal_type));
    return ['All', ...Array.from(set)];
  }, [proofs]);

  const filtered = useMemo(
    () => (dealType === 'All' ? proofs : proofs.filter((p) => p.deal_type === dealType)),
    [proofs, dealType]
  );

  return (
    <div className="page-enter mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
            100% Transparency
          </div>
          <h1 className="mt-1 font-head text-3xl font-black text-white">
            Verified Deal & Payment Proofs
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Screenshots of completed account handovers and instant UPI payouts. Tap any proof to
            inspect full size.
          </p>
        </div>

        <a
          href={config.telegramProofs}
          target="_blank"
          rel="noreferrer"
          className="charge-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-5 py-2.5 text-sm font-bold text-black"
        >
          Open Telegram Proof Channel
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {/* Dual-Lane Counter-Scrolling Rolling Showcase */}
      <div className="mt-8 rounded-3xl border border-cyan-400/15 bg-[#090C16]/80 py-6">
        <RollingProofMarquee proofs={proofs} />
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {dealTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setDealType(type)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
              dealType === type
                ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((proof) => (
          <button
            key={proof.id}
            type="button"
            onClick={() => setSelected(proof)}
            className="card-glass group overflow-hidden rounded-2xl text-left transition hover:-translate-y-1"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0D101B]">
              <img
                src={proof.image_url}
                alt={proof.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300 backdrop-blur">
                <CheckCircle2 className="h-3 w-3" /> {proof.deal_type}
              </span>
            </div>
            <div className="p-4">
              <div className="font-head text-sm font-bold text-white line-clamp-2">
                {proof.title}
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {proof.deal_date}
                </span>
                {proof.amount_inr ? (
                  <span className="font-bold text-amber-300">{formatINR(proof.amount_inr)}</span>
                ) : null}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#0D101B]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/75 p-2 text-white hover:bg-cyan-500 hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.image_url}
              alt={selected.title}
              className="max-h-[75vh] w-full bg-black object-contain"
            />
            <div className="flex items-center justify-between p-4">
              <div>
                <div className="font-head text-sm font-bold text-white">{selected.title}</div>
                <div className="text-xs text-slate-400">
                  {selected.deal_type} • {selected.deal_date}
                </div>
              </div>
              {selected.amount_inr ? (
                <div className="font-head text-base font-extrabold text-amber-300">
                  {formatINR(selected.amount_inr)}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
