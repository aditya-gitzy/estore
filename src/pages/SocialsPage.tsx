import { ExternalLink, ShieldAlert } from 'lucide-react';
import {
  InstagramLogo,
  TelegramLogo,
  WhatsAppLogo,
  YouTubeLogo,
} from '../components/BrandIcons';
import { useStore } from '../context/StoreContext';
import { buildTelegramMessageLink, buildWhatsAppLink } from '../lib/format';

export function SocialsPage() {
  const { config } = useStore();

  const ownerLink = buildTelegramMessageLink(config.telegramOwner, `Hi ${config.shortName}!`);
  const whatsappLink = buildWhatsAppLink(config.whatsappNumber, `Hi ${config.shortName}!`);

  const channels = [
    {
      name: 'Owner Direct (Telegram)',
      handle: `@${config.telegramOwner}`,
      url: ownerLink,
      desc: 'Primary contact for buying, selling, and verifying any deal.',
      badge: 'Primary',
      Logo: TelegramLogo,
    },
    {
      name: 'Main Stock Channel',
      handle: 'Telegram Channel',
      url: config.telegramChannel,
      desc: 'New accounts are posted here first with full details.',
      badge: 'Official',
      Logo: TelegramLogo,
    },
    {
      name: 'Deal Proofs Channel',
      handle: '@SP_ALL_PROOF',
      url: config.telegramProofs,
      desc: 'Live archive of completed deals and customer payouts.',
      badge: 'Verified',
      Logo: TelegramLogo,
    },
    {
      name: 'Official WhatsApp',
      handle: config.whatsappNumber || 'Coming soon',
      url: whatsappLink,
      desc: 'Direct WhatsApp support (managed by owner in Admin).',
      badge: whatsappLink ? 'Active' : 'Soon',
      Logo: WhatsAppLogo,
    },
    {
      name: 'Instagram',
      handle: config.instagramHandle || 'Coming soon',
      url: config.instagramHandle
        ? `https://instagram.com/${config.instagramHandle.replace(/^@/, '')}`
        : null,
      desc: 'Reels, highlights, and account showcases.',
      badge: config.instagramHandle ? 'Active' : 'Soon',
      Logo: InstagramLogo,
    },
    {
      name: 'YouTube',
      handle: config.youtubeHandle || 'Coming soon',
      url: config.youtubeHandle
        ? `https://youtube.com/${config.youtubeHandle.startsWith('@') ? config.youtubeHandle : '@' + config.youtubeHandle}`
        : null,
      desc: 'Account tours and crate opening videos.',
      badge: config.youtubeHandle ? 'Active' : 'Soon',
      Logo: YouTubeLogo,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
        Verification Hub
      </div>
      <h1 className="mt-1 font-head text-3xl font-black text-white">
        Official {config.shortName} Channels
      </h1>
      <p className="mt-2 text-sm text-slate-400">
        These are the ONLY official links for {config.brandName}. Always verify usernames here before
        sending any money.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((ch) => (
          <div key={ch.name} className="card-glass flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-center justify-between">
                <div className="rounded-xl border border-white/10 bg-white/5 p-2">
                  <ch.Logo className="h-7 w-7" />
                </div>
                <span
                  className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                    ch.url
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {ch.badge}
                </span>
              </div>
              <h2 className="mt-4 font-head text-base font-bold text-white">{ch.name}</h2>
              <div className="mt-0.5 text-xs font-semibold text-amber-300">{ch.handle}</div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{ch.desc}</p>
            </div>

            {ch.url ? (
              <a
                href={ch.url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 py-2.5 text-xs font-bold text-white transition hover:bg-cyan-400 hover:text-black"
              >
                Open Link <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="mt-5 inline-flex items-center justify-center rounded-xl border border-white/10 py-2.5 text-xs font-semibold text-slate-500">
                Not Linked Yet
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-6">
        <div className="flex items-center gap-2 font-head text-sm font-bold text-amber-300">
          <ShieldAlert className="h-5 w-5" />
          Stay Safe From Scammers
        </div>
        <p className="mt-2 text-sm text-slate-200">
          Impersonators often copy our logo and create similar usernames. If someone contacts you
          from an account not listed above, do NOT pay—verify directly with{' '}
          <span className="font-bold text-white">@{config.telegramOwner}</span>.
        </p>
      </div>
    </div>
  );
}
