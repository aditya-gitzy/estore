import { Filter, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { StockCard } from '../components/StockCard';
import { useStore } from '../context/StoreContext';

const CATEGORIES = ['All', 'Budget', 'Mid Premium', 'High Premium', 'Offer Sale'] as const;

export function StockPage() {
  const { stock, loading } = useStore();
  const [category, setCategory] = useState<string>('All');
  const [hideSold, setHideSold] = useState(true);

  const filtered = useMemo(() => {
    return stock
      .filter((item) => item.status !== 'hidden')
      .filter((item) => (hideSold ? item.status !== 'sold' : true))
      .filter((item) => (category === 'All' ? true : item.category === category))
      .sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [stock, category, hideSold]);

  const resetFilters = () => {
    setCategory('All');
    setHideSold(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
            Live Inventory
          </div>
          <h1 className="mt-1 font-head text-3xl font-black text-white">BGMI Accounts in Stock</h1>
          <p className="mt-2 text-sm text-slate-400">
            Tap any account to view full details or hit{' '}
            <span className="font-semibold text-amber-300">Buy Now</span> to message the owner with
            the ID &amp; price pre-filled.
          </p>
        </div>
        <div className="text-xs font-semibold text-slate-400">
          Showing <span className="text-white">{filtered.length}</span> accounts
        </div>
      </div>

      {/* Category & Status Filters */}
      <div className="card-glass mt-8 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  category === cat
                    ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-300">
              <input
                type="checkbox"
                checked={hideSold}
                onChange={(e) => setHideSold(e.target.checked)}
                className="h-4 w-4 accent-cyan-400"
              />
              Hide sold
            </label>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-cyan-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="mt-12 text-center text-sm text-slate-400">Loading live stock...</div>
      ) : filtered.length === 0 ? (
        <div className="card-glass mt-10 rounded-2xl p-12 text-center">
          <Filter className="mx-auto h-8 w-8 text-slate-500" />
          <div className="mt-3 font-head text-lg font-bold text-white">No matching accounts</div>
          <p className="mt-1 text-sm text-slate-400">
            Try clearing filters or message the owner for custom sourcing.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <StockCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
