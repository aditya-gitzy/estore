import { Home, LayoutGrid, Radio, Repeat, ShieldCheck } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const MOBILE_TABS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/stock', label: 'Stock', icon: LayoutGrid },
  { to: '/buy-sell', label: 'Buy/Sell', icon: Repeat },
  { to: '/proofs', label: 'Proofs', icon: ShieldCheck },
  { to: '/socials', label: 'Channels', icon: Radio },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-cyan-400/20 bg-[#07080f]/95 backdrop-blur-md lg:hidden"
    >
      <div className="rgb-flow-line h-[1.5px] w-full opacity-75" />
      <div className="mx-auto grid max-w-md grid-cols-5">
        {MOBILE_TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-bold tracking-wide transition ${
                isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <tab.icon
                  className={`h-5 w-5 transition-transform ${isActive ? 'scale-110' : ''}`}
                />
                <span>{tab.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
