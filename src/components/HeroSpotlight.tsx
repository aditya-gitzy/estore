import { ArrowRight, ChevronLeft, ChevronRight, Flame, Lock, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildStockBuyMessage, buildTelegramMessageLink, formatINR } from '../lib/format';
import type { StockItem, StoreConfig } from '../types/store';

export function HeroSpotlight({
  stock,
  config,
}: {
  stock: StockItem[];
  config: StoreConfig;
}) {
  const featured = stock.filter((s) => s.status === 'available').slice(0, 4);
  const [idx, setIdx] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (featured.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % featured.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [featured.length]);

  if (featured.length === 0) return null;
  const active = featured[idx] ?? featured[0];
  const buyUrl = buildTelegramMessageLink(config.telegramOwner, buildStockBuyMessage(active));

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMouse({ x, y });
      }}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-[#0F1528]/95 via-[#0B0E19]/95 to-[#171209]/95 p-5 text-left shadow-[0_25px_70px_-20px_rgba(61,217,255,0.25)] sm:p-7"
    >
      <div className="rgb-flow-line absolute inset-x-0 top-0 h-[2px]" />

      <div className="grid items-center gap-6 md:grid-cols-12">
        {/* Left: Spotlight Info */}
        <div key={active.id} className="page-enter md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-bold tracking-wider text-amber-300 uppercase">
            <Flame className="h-3.5 w-3.5" />
            Featured Spotlight • {active.code}
          </div>

          <h2 className="mt-3 font-head text-xl font-black text-white sm:text-2xl">
            {active.title}
          </h2>

          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-md bg-white/10 px-2.5 py-1 text-slate-200">
              Level {active.level}
            </span>
            <span className="rounded-md bg-white/10 px-2.5 py-1 text-slate-200">
              {active.mythics} Mythics
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-cyan-400/15 px-2.5 py-1 text-cyan-300">
              <Lock className="h-3 w-3" /> {active.login_type}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="price-shine rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-2">
              <div className="text-[10px] font-semibold text-amber-200/80 uppercase">
                Direct Price
              </div>
              <div className="font-head text-xl font-black text-amber-300">
                {formatINR(active.price_inr)}
              </div>
            </div>

            <a
              href={buyUrl}
              target="_blank"
              rel="noreferrer"
              className="charge-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-5 py-3 text-sm font-extrabold text-black transition hover:brightness-110"
            >
              Grab {active.code} Now
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              to="/stock"
              className="text-xs font-bold text-cyan-300 hover:underline"
            >
              See all {stock.length} IDs →
            </Link>
          </div>
        </div>

        {/* Right: Parallax Visual Card */}
        <div className="relative md:col-span-5">
          <div
            style={{
              transform: `translate3d(${mouse.x * -14}px, ${mouse.y * -10}px, 0)`,
              transition: 'transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1)',
            }}
            className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#090C16]"
          >
            {active.images?.[0] ? (
              <img
                src={active.images[0]}
                alt={active.title}
                className="h-full w-full object-cover transition duration-700"
              />
            ) : (
              <div className="cyber-grid flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1530] via-[#10182E] to-[#1E160A] p-4 text-center">
                <Sparkles className="h-8 w-8 text-cyan-300" />
                <div className="mt-2 font-head text-base font-black text-white">
                  {active.code}
                </div>
                <div className="mt-1 text-xs text-slate-400">{active.category}</div>
              </div>
            )}
          </div>

          {featured.length > 1 && (
            <div className="mt-3 flex items-center justify-between">
              <div className="flex gap-1.5">
                {featured.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === idx ? 'w-6 bg-cyan-300' : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i - 1 + featured.length) % featured.length)}
                  aria-label="Previous featured"
                  className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((i) => (i + 1) % featured.length)}
                  aria-label="Next featured"
                  className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
