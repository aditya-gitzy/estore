import { ArrowLeft, CheckCircle2, Lock, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TelegramLogo, WhatsAppLogo } from '../components/BrandIcons';
import { StockCard } from '../components/StockCard';
import { useStore } from '../context/StoreContext';
import {
  buildStockBuyMessage,
  buildTelegramMessageLink,
  buildWhatsAppLink,
  formatINR,
} from '../lib/format';

function PatternedDescription({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1 font-mono text-xs leading-relaxed tracking-wide sm:text-[13px]">
      {lines.map((raw, i) => {
        const line = raw.trim();
        if (!line) return <div key={i} className="h-2.5" />;
        if (line.startsWith('#')) {
          return (
            <div key={i} className="pt-2 font-head text-xs font-extrabold text-cyan-300 tracking-wider">
              {line}
            </div>
          );
        }
        if (line.includes(' - ')) {
          const [k, ...rest] = line.split(' - ');
          return (
            <div key={i} className="text-slate-200">
              <span className="font-bold text-slate-400">{k} - </span>
              <span className="font-semibold text-white">{rest.join(' - ')}</span>
            </div>
          );
        }
        return (
          <div key={i} className="text-slate-200">
            {line}
          </div>
        );
      })}
    </div>
  );
}

export function StockDetailPage() {
  const { code } = useParams<{ code: string }>();
  const { stock, config } = useStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const item = stock.find(
    (s) => s.code.toLowerCase() === (code ?? '').toLowerCase() && s.status !== 'hidden'
  );

  if (!item) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-head text-2xl font-black text-white">Account Not Found</h1>
        <p className="mt-2 text-sm text-slate-400">This ID may have been sold or removed.</p>
        <Link
          to="/stock"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-400/15 px-5 py-2.5 text-sm font-bold text-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Available Stock
        </Link>
      </div>
    );
  }

  const images = item.images ?? [];
  const activeImg = images[imgIdx];
  const buyMessage = buildStockBuyMessage(item);
  const telegramUrl = buildTelegramMessageLink(config.telegramOwner, buyMessage);
  const whatsappUrl = buildWhatsAppLink(config.whatsappNumber, buyMessage);

  const moreIds = stock
    .filter((s) => s.id !== item.id && s.status === 'available')
    .slice(0, 3);

  return (
    <div className="page-enter mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-bold">
        <Link
          to="/stock"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All IDs
        </Link>
        <span className="rounded-lg bg-cyan-400/15 px-3 py-1.5 font-head text-cyan-300">
          {item.code}
        </span>
        <span className="rounded-lg bg-amber-400/15 px-3 py-1.5 text-amber-300 uppercase">
          {item.category}
        </span>
      </div>

      {/* Main Split Card (Ragegod-style) */}
      <div className="rgb-box overflow-hidden rounded-3xl p-4 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Screenshot Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080a14]">
              {activeImg ? (
                <img
                  src={activeImg}
                  alt={item.title}
                  onClick={() => setZoomOpen(true)}
                  className="h-full w-full cursor-zoom-in object-cover transition duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="cyber-grid flex h-full w-full flex-col items-center justify-center text-center">
                  <Sparkles className="h-10 w-10 text-cyan-300" />
                  <div className="mt-2 font-head text-lg font-bold text-white">{item.code}</div>
                </div>
              )}
              <span className="absolute right-3 top-3 rounded-lg bg-purple-600/80 px-3 py-1 text-[11px] font-bold uppercase text-white backdrop-blur">
                {item.category}
              </span>
            </div>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2.5 sm:grid-cols-6">
                {images.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setImgIdx(i)}
                    className={`aspect-[16/10] overflow-hidden rounded-xl border transition ${
                      i === imgIdx
                        ? 'border-cyan-400 ring-2 ring-cyan-400/40'
                        : 'border-white/10 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Elaborative Patterned Spec Panel */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h1 className="font-head text-xl font-black text-white sm:text-2xl">
                {item.title}
              </h1>

              <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-[#090c18]/90 p-4 sm:p-5">
                {item.description ? (
                  <PatternedDescription text={item.description} />
                ) : (
                  <div className="space-y-1.5 font-mono text-xs text-slate-200">
                    <div>LEVEL - {item.level}</div>
                    <div>MYTHICS - {item.mythics}</div>
                    <div>LOGIN - {item.login_type.toUpperCase()}</div>
                  </div>
                )}

                {item.highlights?.length > 0 && !item.description.includes('#') && (
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <div className="font-head text-[11px] font-bold text-cyan-300 uppercase">
                      #HIGHLIGHTS
                    </div>
                    <ul className="mt-1.5 space-y-1 font-mono text-xs text-slate-200">
                      {item.highlights.map((h, idx) => (
                        <li key={idx}>• {h.toUpperCase()}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {/* Login Badge */}
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#090c18] px-4 py-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-slate-400 uppercase">
                  <Lock className="h-3.5 w-3.5 text-cyan-300" /> Login
                </span>
                <span className="inline-flex items-center gap-1.5 font-bold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  {item.login_type}
                </span>
              </div>

              {/* Metallic Price Pill */}
              <div className="price-shine flex items-center justify-between rounded-xl bg-gradient-to-r from-slate-200 via-white to-slate-300 px-4 py-2.5 text-black shadow-lg">
                <span className="font-head text-sm font-black">
                  {formatINR(item.price_inr)}/- INR ONLY
                </span>
                {item.original_price_inr && item.original_price_inr > item.price_inr && (
                  <span className="text-xs font-bold text-slate-600 line-through">
                    {formatINR(item.original_price_inr)}
                  </span>
                )}
              </div>

              {/* Buy Buttons with Original Logos */}
              {item.status === 'sold' ? (
                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-xl bg-white/10 py-3 text-sm font-bold text-slate-400"
                >
                  SOLD OUT
                </button>
              ) : (
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="charge-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#229ED9] px-5 py-3 text-sm font-extrabold text-white shadow-[0_0_24px_rgba(34,158,217,0.35)] transition hover:brightness-110"
                  >
                    <TelegramLogo className="h-5 w-5" />
                    BUY ON TELEGRAM
                  </a>
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-white shadow-[0_0_24px_rgba(37,211,102,0.3)] transition hover:brightness-110"
                    >
                      <WhatsAppLogo className="h-5 w-5" />
                      WHATSAPP
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* More IDs in this range */}
      {moreIds.length > 0 && (
        <div className="mt-14">
          <div className="text-center font-head text-xs font-bold tracking-[0.25em] text-slate-400 uppercase">
            More IDs in Stock
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {moreIds.map((m) => (
              <StockCard key={m.id} item={m} />
            ))}
          </div>
        </div>
      )}

      {/* Lightbox */}
      {zoomOpen && activeImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-cyan-400 hover:text-black"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={activeImg}
            alt={item.title}
            className="max-h-[90vh] max-w-5xl rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
