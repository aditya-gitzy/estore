import { ArrowRight, ChevronLeft, ChevronRight, Lock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import {
  buildStockBuyMessage,
  buildTelegramMessageLink,
  buildWhatsAppLink,
  formatINR,
} from '../lib/format';
import type { StockItem } from '../types/store';
import { TelegramLogo, WhatsAppLogo } from './BrandIcons';

export function StockCard({ item }: { item: StockItem }) {
  const { config } = useStore();
  const [imgIdx, setImgIdx] = useState(0);

  const hasImages = item.images && item.images.length > 0;
  const buyMessage = buildStockBuyMessage(item);
  const telegramUrl = buildTelegramMessageLink(config.telegramOwner, buyMessage);
  const whatsappUrl = buildWhatsAppLink(config.whatsappNumber, buyMessage);

  const statusStyles: Record<StockItem['status'], string> = {
    available: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
    reserved: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
    sold: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
    hidden: 'bg-slate-500/15 text-slate-300 border-slate-400/30',
  };

  const discountPct =
    item.original_price_inr && item.original_price_inr > item.price_inr
      ? Math.round(((item.original_price_inr - item.price_inr) / item.original_price_inr) * 100)
      : null;

  return (
    <article className="card-glass group flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1">
      {/* Image Carousel / Cyber Fallback */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D101B]">
        {hasImages ? (
          <>
            <img
              src={item.images[imgIdx]}
              alt={`${item.code} - ${item.title}`}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {item.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setImgIdx((i) => (i - 1 + item.images.length) % item.images.length)}
                  aria-label="Previous screenshot"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-1.5 text-white backdrop-blur hover:bg-cyan-500 hover:text-black"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setImgIdx((i) => (i + 1) % item.images.length)}
                  aria-label="Next screenshot"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-1.5 text-white backdrop-blur hover:bg-cyan-500 hover:text-black"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {item.images.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all ${
                        i === imgIdx ? 'w-4 bg-cyan-300' : 'w-1.5 bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="cyber-grid flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1226] via-[#101629] to-[#1A140A] p-4 text-center">
            <Sparkles className="h-8 w-8 text-cyan-300/80" />
            <div className="mt-2 font-head text-sm font-bold tracking-widest text-white">
              {item.code}
            </div>
            <div className="mt-1 text-xs text-slate-400">
              Screenshots verified on Telegram DM
            </div>
          </div>
        )}

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-lg bg-black/75 px-2.5 py-1 font-head text-xs font-bold text-cyan-300 backdrop-blur">
            {item.code}
          </span>
          <span className="rounded-lg bg-amber-400/15 px-2.5 py-1 text-xs font-semibold text-amber-300 border border-amber-400/30 backdrop-blur">
            {item.category}
          </span>
        </div>

        <span
          className={`absolute right-3 top-3 rounded-lg border px-2.5 py-1 text-[11px] font-bold uppercase backdrop-blur ${statusStyles[item.status]}`}
        >
          {item.status}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <Link to={`/stock/${item.code}`} className="group/title block">
          <h3 className="font-head text-base font-bold leading-snug text-white line-clamp-2 transition group-hover/title:text-cyan-300">
            {item.title}
          </h3>
        </Link>

        <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-300">
          <span className="rounded-md bg-white/5 px-2.5 py-1">Lvl {item.level}</span>
          <span className="rounded-md bg-white/5 px-2.5 py-1">{item.mythics} Mythics</span>
          <span className="inline-flex items-center gap-1 rounded-md bg-cyan-400/10 px-2.5 py-1 text-cyan-300">
            <Lock className="h-3 w-3" />
            {item.login_type}
          </span>
        </div>

        {item.highlights?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.highlights.slice(0, 4).map((hl, idx) => (
              <span
                key={idx}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-slate-300"
              >
                • {hl}
              </span>
            ))}
          </div>
        )}

        {item.description && (
          <p className="mt-3 text-xs leading-relaxed text-slate-400 line-clamp-2">
            {item.description}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between border-t border-white/10 pt-4">
            <div className="price-shine rounded-lg pr-2">
              <div className="text-[11px] font-medium text-slate-400 uppercase">Direct Price</div>
              <div className="flex items-baseline gap-2">
                <span className="font-head text-xl font-extrabold text-amber-300">
                  {formatINR(item.price_inr)}
                </span>
                {item.original_price_inr && item.original_price_inr > item.price_inr && (
                  <span className="text-xs text-slate-500 line-through">
                    {formatINR(item.original_price_inr)}
                  </span>
                )}
              </div>
            </div>
            {discountPct && (
              <span className="price-shine rounded-md bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/25">
                {discountPct}% OFF
              </span>
            )}
          </div>

          <div className="mt-4 flex gap-2">
            <Link
              to={`/stock/${item.code}`}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              View ID <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {item.status === 'sold' ? (
              <button
                type="button"
                disabled
                className="flex-1 cursor-not-allowed rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-bold text-slate-500"
              >
                Sold Out
              </button>
            ) : (
              <>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-4 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
                >
                  <TelegramLogo className="h-4 w-4" />
                  Buy Now
                </a>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Buy on WhatsApp"
                    className="inline-flex items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2.5 transition hover:bg-emerald-500/25"
                  >
                    <WhatsAppLogo className="h-4 w-4" />
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
