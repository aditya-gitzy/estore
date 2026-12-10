import { ArrowRight, CheckCircle2, Flame, MessageSquareQuote, Send, ShieldCheck, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroSpotlight } from '../components/HeroSpotlight';
import { RollingProofMarquee, TiltedProofWallBanner } from '../components/RollingProofWall';
import { StockCard } from '../components/StockCard';
import { useStore } from '../context/StoreContext';
import { useCountUp, useReveal } from '../hooks/useReveal';
import { buildTelegramMessageLink } from '../lib/format';

export function HomePage() {
  const { config, stock, reviews, proofs } = useStore();
  const featuredStock = stock.filter((s) => s.status !== 'hidden').slice(0, 3);
  const topReviews = reviews.slice(0, 3);
  const ownerUrl = buildTelegramMessageLink(
    config.telegramOwner,
    `Hi ${config.shortName}, I want to check available IDs.`
  );

  const animatedDeals = useCountUp(10000, 1400);
  const stockReveal = useReveal();
  const proofReveal = useReveal();
  const trustReveal = useReveal();
  const reviewsReveal = useReveal();

  return (
    <div className="page-enter">
      {/* HERO */}
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div className="hero-grid-floor" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(138, 77, 255, 0.18), transparent 55%), radial-gradient(circle at 85% 85%, rgba(0, 229, 255, 0.12), transparent 45%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <div className="mb-3 text-xs font-extrabold tracking-[0.28em] text-amber-400 uppercase drop-shadow-[0_0_12px_rgba(245,158,11,0.5)]">
            JAY BAJARANGABALI
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-bold tracking-widest text-cyan-300 uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse" />
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            ★ {config.tagline}
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl font-head text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Trusted <span className="text-gradient-brand">BGMI Accounts</span> Direct From The Owner
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">
            Buy a verified, single-login BGMI account or sell yours for instant payout. Zero
            middlemen—every deal is handled directly by the owner and backed by real transaction
            proofs.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/stock"
              className="charge-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-7 py-3.5 text-sm font-extrabold text-black shadow-[0_0_30px_rgba(212,175,55,0.35)] transition hover:scale-[1.02] hover:brightness-110"
            >
              Available Stock
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/buy-sell"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-[#0A1A4A]/60 px-7 py-3.5 text-sm font-bold text-cyan-200 transition hover:bg-cyan-400/15"
            >
              Buy / Sell Your ID
            </Link>
          </div>

          {/* AUTO-ADVANCING HERO SPOTLIGHT CAROUSEL */}
          <HeroSpotlight stock={stock} config={config} />

          {/* STATS STRIP WITH COUNT-UP */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Deals Completed', value: `${animatedDeals.toLocaleString('en-IN')}+` },
              { label: 'Happy Customers', value: '95%+' },
              { label: 'Owner Support', value: '24/7 Direct' },
              { label: 'Handover Speed', value: 'Instant' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rgb-box rounded-2xl px-4 py-4 backdrop-blur transition hover:-translate-y-1"
              >
                <div className="font-head text-xl font-extrabold text-amber-300 sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium tracking-wider text-slate-400 uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="rgb-flow-line h-[2px] w-full opacity-70" />

      {/* FEATURED STOCK */}
      <section
        ref={stockReveal.ref}
        className={`fade-reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 ${
          stockReveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
              Fresh Inventory
            </div>
            <h2 className="mt-1 font-head text-2xl font-extrabold text-white sm:text-3xl">
              Featured BGMI Accounts
            </h2>
          </div>
          <Link
            to="/stock"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-300 hover:underline"
          >
            View all stock <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredStock.map((item) => (
            <StockCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* 3D TILTED ROLLING PROOF WALL + HORIZONTAL MARQUEE */}
      <section
        ref={proofReveal.ref}
        className={`fade-reveal mx-auto max-w-7xl px-4 pb-16 sm:px-6 ${
          proofReveal.visible ? 'is-visible' : ''
        }`}
      >
        <TiltedProofWallBanner proofs={proofs} dealsCount={config.dealsCount} />

        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
              Live Rolling Deal Proofs (Hover to Pause • Click to Zoom)
            </span>
            <Link to="/proofs" className="text-xs font-bold text-amber-300 hover:underline">
              All proofs →
            </Link>
          </div>
          <RollingProofMarquee proofs={proofs} />
        </div>
      </section>

      {/* WHY TRUST US */}
      <section
        ref={trustReveal.ref}
        className={`fade-reveal border-y border-white/10 bg-[#0B0D15] py-16 ${
          trustReveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
              Why {config.shortName}
            </div>
            <h2 className="mt-1 font-head text-2xl font-extrabold text-white sm:text-3xl">
              Simple, Direct & Verified
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: '100% Real Proofs',
                desc: 'Every completed deal and seller payout is published in our Proofs gallery and Telegram proof channel.',
              },
              {
                icon: Send,
                title: 'Direct Owner Only',
                desc: 'Zero third-party brokers. Chat directly with the verified owner on Telegram or WhatsApp.',
              },
              {
                icon: Zap,
                title: 'Clean Single-Bind IDs',
                desc: 'Each account is checked for login binds, gunlab level, and inventory before listing.',
              },
            ].map((card) => (
              <div key={card.title} className="card-glass rounded-2xl p-6 hover:-translate-y-1">
                <div className="inline-flex rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-300">
                  <card.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-head text-lg font-bold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS PREVIEW + CTA */}
      <section
        ref={reviewsReveal.ref}
        className={`fade-reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 ${
          reviewsReveal.visible ? 'is-visible' : ''
        }`}
      >
        {config.reviewsEnabled !== false && (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="text-xs font-bold tracking-widest text-amber-300 uppercase">
                  Community Feedback
                </div>
                <h2 className="mt-1 font-head text-2xl font-extrabold text-white sm:text-3xl">
                  What Buyers & Sellers Say
                </h2>
              </div>
              <Link
                to="/reviews"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-300 hover:underline"
              >
                Read all reviews <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {topReviews.map((rev) => (
                <div key={rev.id} className="card-glass rounded-2xl p-6 hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Verified
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">“{rev.message}”</p>
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <div className="text-sm font-bold text-white">{rev.customer_name}</div>
                    <div className="text-xs text-cyan-300">{rev.deal_tag}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="relative mt-14 overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-r from-[#0A1A4A]/80 via-[#121629] to-[#1D1609]/80 p-8 text-center sm:p-12">
          <div className="rgb-flow-line absolute inset-x-0 top-0 h-[2px]" />
          <MessageSquareQuote className="mx-auto h-9 w-9 text-amber-300" />
          <h3 className="mt-3 font-head text-2xl font-extrabold text-white sm:text-3xl">
            Looking for a Specific BGMI ID?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Tell us your budget and required skins (Glacier, Fool, X-Suit, Supercar) and the owner
            will source or match one for you.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={ownerUrl}
              target="_blank"
              rel="noreferrer"
              className="charge-btn inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-6 py-3 text-sm font-extrabold text-black"
            >
              <Send className="h-4 w-4" />
              Message @{config.telegramOwner}
            </a>
            <Link
              to="/proofs"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              View Deal Proofs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
