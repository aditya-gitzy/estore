import { ArrowRight, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatINR } from '../lib/format';
import type { ProofItem } from '../types/store';

/**
 * Dual-lane counter-scrolling horizontal marquee with edge-fade masks.
 * Hovering pauses the roll; clicking any proof opens the lightbox.
 */
export function RollingProofMarquee({ proofs }: { proofs: ProofItem[] }) {
  const [selected, setSelected] = useState<ProofItem | null>(null);
  if (proofs.length === 0) return null;

  const laneA = [...proofs, ...proofs, ...proofs];
  const laneB = [...proofs.slice().reverse(), ...proofs.slice().reverse(), ...proofs.slice().reverse()];

  const renderCard = (proof: ProofItem, key: string) => (
    <button
      key={key}
      type="button"
      onClick={() => setSelected(proof)}
      className="group relative mx-2.5 w-52 shrink-0 overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#0D101B] text-left transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 sm:w-60"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <img
          src={proof.image_url}
          alt={proof.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-400/30 backdrop-blur">
          <CheckCircle2 className="h-3 w-3" /> {proof.deal_type}
        </span>
      </div>
      <div className="p-3">
        <div className="font-head text-xs font-bold text-white line-clamp-1">{proof.title}</div>
        <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
          <span>{proof.deal_date}</span>
          {proof.amount_inr ? (
            <span className="font-bold text-amber-300">{formatINR(proof.amount_inr)}</span>
          ) : null}
        </div>
      </div>
    </button>
  );

  return (
    <>
      <div className="space-y-4">
        <div className="marquee-wrap mask-fade-x overflow-hidden py-1">
          <div className="marquee-track-left">
            {laneA.map((p, i) => renderCard(p, `a-${p.id}-${i}`))}
          </div>
        </div>
        <div className="marquee-wrap mask-fade-x overflow-hidden py-1">
          <div className="marquee-track-right">
            {laneB.map((p, i) => renderCard(p, `b-${p.id}-${i}`))}
          </div>
        </div>
      </div>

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
    </>
  );
}

/**
 * 3D-tilted alternating vertical rolling proof wall banner for HomePage.
 */
export function TiltedProofWallBanner({
  proofs,
  dealsCount,
}: {
  proofs: ProofItem[];
  dealsCount: string;
}) {
  const items = proofs.length > 0 ? [...proofs, ...proofs, ...proofs] : [];

  return (
    <div className="wall-wrap relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-[#090C16] p-8 sm:p-12">
      {/* 3D Tilted Rolling Columns on the right */}
      {items.length > 0 && (
        <div className="pointer-events-none absolute -right-10 -top-16 bottom-0 hidden w-[58%] overflow-hidden opacity-60 md:block">
          <div className="wall-tilt grid grid-cols-3 gap-3">
            <div className="col-roll-up space-y-3">
              {items.map((p, i) => (
                <img
                  key={`c1-${i}`}
                  src={p.image_url}
                  alt=""
                  className="aspect-[4/5] w-full rounded-xl border border-white/10 object-cover"
                />
              ))}
            </div>
            <div className="col-roll-down space-y-3">
              {items.map((p, i) => (
                <img
                  key={`c2-${i}`}
                  src={p.image_url}
                  alt=""
                  className="aspect-[4/5] w-full rounded-xl border border-white/10 object-cover"
                />
              ))}
            </div>
            <div className="col-roll-up space-y-3">
              {items.map((p, i) => (
                <img
                  key={`c3-${i}`}
                  src={p.image_url}
                  alt=""
                  className="aspect-[4/5] w-full rounded-xl border border-white/10 object-cover"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Dark left-to-right gradient mask so text stays crisp */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070912] via-[#070912]/90 to-transparent" />

      <div className="relative z-10 max-w-xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          100% Proof-Backed Deals
        </div>
        <h3 className="mt-4 font-head text-2xl font-black text-white sm:text-4xl">
          {dealsCount} Completed Deals & Counting
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          Every account handover and instant UPI payout is archived with real screenshots. Inspect
          our live proof wall before making a deal.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/proofs"
            className="charge-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-6 py-3 text-sm font-extrabold text-black transition hover:brightness-110"
          >
            Explore Proof Wall
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-6 py-3 text-sm font-bold text-cyan-200 hover:bg-cyan-400/20"
          >
            Customer Feedback
          </Link>
        </div>
      </div>
    </div>
  );
}
