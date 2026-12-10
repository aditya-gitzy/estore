import { ArrowRight, CheckCircle2, Copy } from 'lucide-react';
import { useState } from 'react';
import { TelegramLogo, WhatsAppLogo } from '../components/BrandIcons';
import { useStore } from '../context/StoreContext';
import { buildTelegramMessageLink, buildWhatsAppLink } from '../lib/format';

const DEFAULT_BUY_MSG = `Hi SP ACC STORE, I want to BUY a BGMI account:
• My Budget: ₹
• Must-have Skins (Glacier/X-Suit/Cars): 
• Preferred Login Type (Twitter/FB/Google): 
• Target Purchase Date: Today`;

const DEFAULT_SELL_MSG = `Hi SP ACC STORE, I want to SELL my BGMI account:
• Account Level & Mythics: 
• Main Gunlab / X-Suits / Cars: 
• Login Bind Type (Single/Double): 
• Expected Price: ₹
(I am ready to share Gunlab, Inventory, Profile & Login screenshots)`;

export function BuySellPage() {
  const { config } = useStore();
  const [buyMsg, setBuyMsg] = useState(DEFAULT_BUY_MSG);
  const [sellMsg, setSellMsg] = useState(DEFAULT_SELL_MSG);
  const [copied, setCopied] = useState<'buy' | 'sell' | null>(null);

  const handleCopy = async (kind: 'buy' | 'sell', text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(kind);
    setTimeout(() => setCopied(null), 1800);
  };

  const buyTg = buildTelegramMessageLink(config.telegramOwner, buyMsg);
  const buyWa = buildWhatsAppLink(config.whatsappNumber, buyMsg);
  const sellTg = buildTelegramMessageLink(config.telegramOwner, sellMsg);
  const sellWa = buildWhatsAppLink(config.whatsappNumber, sellMsg);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
          Direct Owner Desk
        </div>
        <h1 className="mt-1 font-head text-3xl font-black text-white sm:text-4xl">
          Buy or Sell a BGMI Account
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400">
          Customize the message template below and send it straight to{' '}
          <span className="font-semibold text-white">@{config.telegramOwner}</span>. Takes under a
          minute.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* BUY CARD */}
        <div className="card-glass rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-lg bg-cyan-400/15 px-3 py-1 text-xs font-bold text-cyan-300 uppercase">
              For Buyers
            </span>
            <button
              type="button"
              onClick={() => handleCopy('buy', buyMsg)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied === 'buy' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <h2 className="mt-3 font-head text-xl font-bold text-white">Request / Buy an Account</h2>
          <p className="mt-1 text-xs text-slate-400">
            Tell us your budget and dream skins—we’ll match from stock or custom-source it.
          </p>

          <textarea
            rows={7}
            value={buyMsg}
            onChange={(e) => setBuyMsg(e.target.value)}
            className="mt-4 w-full rounded-xl border border-white/10 bg-[#090B12] p-3.5 text-sm text-slate-200 focus:border-cyan-400/50 focus:outline-none"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={buyTg}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-5 py-3 text-sm font-extrabold text-black transition hover:brightness-110"
            >
              <TelegramLogo className="h-4 w-4" />
              Send on Telegram
            </a>
            {buyWa ? (
              <a
                href={buyWa}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-5 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/25"
              >
                <WhatsAppLogo className="h-4 w-4" />
                WhatsApp
              </a>
            ) : (
              <span className="inline-flex items-center rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-500">
                WhatsApp (Configure in Admin)
              </span>
            )}
          </div>
        </div>

        {/* SELL CARD */}
        <div className="card-glass rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-lg bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-300 uppercase">
              For Sellers
            </span>
            <button
              type="button"
              onClick={() => handleCopy('sell', sellMsg)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied === 'sell' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <h2 className="mt-3 font-head text-xl font-bold text-white">Sell Your BGMI ID</h2>
          <p className="mt-1 text-xs text-slate-400">
            Instant UPI payout after verifying gunlab, inventory, profile, and single-login bind.
          </p>

          <textarea
            rows={7}
            value={sellMsg}
            onChange={(e) => setSellMsg(e.target.value)}
            className="mt-4 w-full rounded-xl border border-white/10 bg-[#090B12] p-3.5 text-sm text-slate-200 focus:border-cyan-400/50 focus:outline-none"
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={sellTg}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 px-5 py-3 text-sm font-extrabold text-black transition hover:brightness-110"
            >
              <TelegramLogo className="h-4 w-4" />
              Send on Telegram
            </a>
            {sellWa ? (
              <a
                href={sellWa}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-5 py-3 text-sm font-bold text-emerald-300 hover:bg-emerald-500/25"
              >
                <WhatsAppLogo className="h-4 w-4" />
                WhatsApp
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            step: '01',
            title: 'Send Your Details',
            desc: 'Tap Send on Telegram with your pre-filled budget or account specs.',
          },
          {
            step: '02',
            title: 'Verify & Confirm Price',
            desc: 'Owner verifies screenshots, login bind, and confirms final price directly.',
          },
          {
            step: '03',
            title: 'Handover & Proof Posted',
            desc: 'Secure credential transfer & UPI settlement, then deal proof goes live.',
          },
        ].map((item) => (
          <div key={item.step} className="card-glass rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="font-head text-2xl font-black text-cyan-300/60">{item.step}</span>
              <CheckCircle2 className="h-5 w-5 text-amber-300" />
            </div>
            <h3 className="mt-3 font-head text-base font-bold text-white">{item.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
            <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-cyan-300">
              Fast & Direct <ArrowRight className="h-3 w-3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
