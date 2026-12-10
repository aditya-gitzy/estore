import { Menu, MessageCircle, ShieldCheck, X, Zap } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { buildTelegramMessageLink } from '../lib/format';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/stock', label: 'Stock' },
  { to: '/proofs', label: 'Proofs' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/buy-sell', label: 'Buy / Sell' },
  { to: '/updates', label: 'Updates' },
  { to: '/socials', label: 'Socials' },
];

export function Navbar() {
  const { config } = useStore();
  const [open, setOpen] = useState(false);

  const navItems = NAV_ITEMS.filter((item) =>
    item.to === '/reviews' ? config.reviewsEnabled !== false : true
  );

  const chatUrl = buildTelegramMessageLink(
    config.telegramOwner,
    `Hi ${config.shortName}, I want to enquire about BGMI accounts.`
  );

  return (
    <header className="sticky top-0 z-40 bg-[#05050a]/90 backdrop-blur-xl">
      {config.noticeBanner && (
        <div className="border-b border-white/10 bg-gradient-to-r from-[#0e0a24] via-[#13192E] to-[#1a0a24] px-4 py-1.5 text-center text-xs font-medium tracking-wide text-amber-300">
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-cyan-300" />
            {config.noticeBanner}
          </span>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-400/20 to-amber-400/20 shadow-[0_0_20px_rgba(61,217,255,0.2)] transition group-hover:scale-105">
            <ShieldCheck className="h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <div className="font-head text-base font-extrabold tracking-wider text-gradient-brand sm:text-lg">
              {config.brandName}
            </div>
            <div className="text-[10px] font-semibold tracking-[0.2em] text-amber-400/90 uppercase">
              ★ {config.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/30'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={chatUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-4 py-2 text-sm font-bold text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] transition hover:brightness-110 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            Chat Owner
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-200 hover:border-cyan-400/40 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0B0D15] px-4 py-4 lg:hidden">
          <div className="grid gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive ? 'bg-cyan-400/15 text-cyan-300' : 'text-slate-300 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={chatUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-4 py-2.5 text-sm font-bold text-black"
            >
              <MessageCircle className="h-4 w-4" />
              Chat with Owner (@{config.telegramOwner})
            </a>
          </div>
        </div>
      )}
      <div className="rgb-flow-line h-[2px] w-full opacity-80" />
    </header>
  );
}
