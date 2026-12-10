import { Lock, Send, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { buildTelegramMessageLink } from '../lib/format';

export function Footer() {
  const { config } = useStore();
  const ownerUrl = buildTelegramMessageLink(config.telegramOwner, 'Hi SP STORE!');

  return (
    <footer className="relative bg-[#040408] pt-12 pb-8">
      <div className="rgb-flow-line absolute inset-x-0 top-0 h-[2px] opacity-80" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-head text-lg font-extrabold tracking-wider text-gradient-brand">
              {config.brandName}
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Direct owner-to-player BGMI account deals since 2021. Every transaction is backed by
              real community proofs.
            </p>
          </div>

          <div>
            <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
              Quick Links
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-300">
              <Link to="/stock" className="hover:text-cyan-300">Available Stock</Link>
              <Link to="/proofs" className="hover:text-cyan-300">Deal Proofs</Link>
              {config.reviewsEnabled !== false && (
                <Link to="/reviews" className="hover:text-cyan-300">Customer Reviews</Link>
              )}
              <Link to="/buy-sell" className="hover:text-cyan-300">Buy / Sell ID</Link>
              <Link to="/updates" className="hover:text-cyan-300">Store Updates</Link>
              <Link to="/socials" className="hover:text-cyan-300">Official Socials</Link>
            </div>
          </div>

          <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
              <ShieldAlert className="h-4 w-4" />
              Anti-Impersonator Notice
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Only deal with <span className="font-semibold text-white">@{config.telegramOwner}</span> or links
              listed on our Socials page. We never message first asking for payments.
            </p>
            <a
              href={ownerUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 hover:underline"
            >
              <Send className="h-3.5 w-3.5" />
              Verify with Owner on Telegram
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <div>
            © {new Date().getFullYear()} {config.shortName}. Not affiliated with KRAFTON or BGMI.
          </div>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <Lock className="h-3 w-3" />
            Owner Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
