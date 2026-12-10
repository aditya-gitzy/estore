import {
  Bell,
  Check,
  Edit3,
  ImagePlus,
  Lock,
  LogOut,
  MessageSquare,
  Package,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../lib/format';
import { checkIsAdmin, uploadStoreImage } from '../lib/storeApi';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { StockCategory, StockItem, StockStatus, StoreConfig } from '../types/store';

type AdminTab = 'stock' | 'proofs' | 'reviews' | 'updates' | 'settings';

export function AdminPage() {
  const { config, stock, proofs, reviews, updates, refreshAll } = useStore();
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [tab, setTab] = useState<AdminTab>('stock');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    const verify = async () => {
      setAuthLoading(true);
      const res = await checkIsAdmin();
      setIsAdmin(res.isAdmin);
      setAdminEmail(res.email);
      setAuthLoading(false);
      if (res.isAdmin) {
        await refreshAll(true);
      }
    };
    void verify();
  }, [refreshAll]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setAuthError(error.message);
      return;
    }
    const res = await checkIsAdmin();
    if (!res.isAdmin) {
      await supabase.auth.signOut();
      setAuthError('Access denied. This account is not registered in admin_users.');
      return;
    }
    setIsAdmin(true);
    setAdminEmail(res.email);
    await refreshAll(true);
    notify('Signed in as Owner Admin.');
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAdmin(false);
    setAdminEmail(null);
    await refreshAll(false);
  };

  if (!isSupabaseConfigured) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="card-glass rounded-2xl p-8">
          <Lock className="h-9 w-9 text-amber-300" />
          <h1 className="mt-3 font-head text-2xl font-black text-white">
            Admin Panel Ready — Connect Supabase
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            To activate secure owner-only login and live database editing, add your Supabase project
            keys to <code className="text-cyan-300">.env</code> and run{' '}
            <code className="text-cyan-300">supabase/schema.sql</code>.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-xs text-slate-400">
            <li>Create a free project at supabase.com and run <code>supabase/schema.sql</code>.</li>
            <li>Disable public signups in Authentication → Providers → Email.</li>
            <li>Create your friend’s single admin user in Authentication → Users and insert their UUID into <code>public.admin_users</code>.</li>
            <li>Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> in <code>.env</code> (and Netlify/Vercel env vars).</li>
          </ol>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return <div className="py-20 text-center text-sm text-slate-400">Verifying owner session...</div>;
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <form onSubmit={handleLogin} className="card-glass rounded-2xl p-7">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-2.5 text-cyan-300">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-head text-xl font-black text-white">Owner Admin Login</h1>
              <p className="text-xs text-slate-400">Protected by Supabase Auth + RLS</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300">Owner Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@spaccstore.in"
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none"
              />
            </div>

            {authError && (
              <div className="rounded-xl border border-rose-400/30 bg-rose-500/15 p-3 text-xs text-rose-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] py-2.5 text-sm font-extrabold text-black transition hover:brightness-110"
            >
              Sign In to Admin
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-400/40 bg-[#0E1814] px-4 py-3 text-xs font-bold text-emerald-300 shadow-2xl">
          {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
            Owner Control Center
          </div>
          <h1 className="mt-1 font-head text-2xl font-black text-white sm:text-3xl">
            {config.brandName} Admin
          </h1>
          <div className="mt-1 text-xs text-slate-400">Signed in as {adminEmail}</div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 hover:border-rose-400/40 hover:text-rose-300"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: 'stock', label: `Stock & Prices (${stock.length})`, icon: Package },
          { id: 'proofs', label: `Deal Proofs (${proofs.length})`, icon: ImagePlus },
          { id: 'reviews', label: `Feedback (${reviews.length})`, icon: MessageSquare },
          { id: 'updates', label: `Updates (${updates.length})`, icon: Bell },
          { id: 'settings', label: 'Store Settings', icon: Settings },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as AdminTab)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              tab === t.id
                ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === 'stock' && <StockManager stock={stock} onSaved={async (m) => { await refreshAll(true); notify(m); }} />}
        {tab === 'proofs' && <ProofsManager proofs={proofs} onSaved={async (m) => { await refreshAll(true); notify(m); }} />}
        {tab === 'reviews' && <ReviewsManager reviews={reviews} config={config} onSaved={async (m) => { await refreshAll(true); notify(m); }} />}
        {tab === 'updates' && <UpdatesManager updates={updates} onSaved={async (m) => { await refreshAll(true); notify(m); }} />}
        {tab === 'settings' && <SettingsManager config={config} onSaved={async (m) => { await refreshAll(true); notify(m); }} />}
      </div>
    </div>
  );
}

// ---------------- 1. STOCK & PRICE MANAGER ----------------

function getNextStockCode(stock: StockItem[]): string {
  let max = 0;
  for (const item of stock) {
    const match = /^SP-(\d+)$/i.exec(item.code.trim());
    if (match) {
      const n = Number(match[1]);
      if (n > max) max = n;
    }
  }
  return `SP-${String(max + 1).padStart(3, '0')}`;
}

function StockManager({ stock, onSaved }: { stock: StockItem[]; onSaved: (msg: string) => Promise<void> }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [code, setCode] = useState(() => getNextStockCode(stock));
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<StockCategory>('Mid Premium');
  const [price, setPrice] = useState('');
  const [origPrice, setOrigPrice] = useState('');
  const [level, setLevel] = useState('75');
  const [mythics, setMythics] = useState('15');
  const [loginType, setLoginType] = useState('Single Twitter');
  const [highlights, setHighlights] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<StockStatus>('available');
  const [featured, setFeatured] = useState(true);
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!editingId) {
      setCode(getNextStockCode(stock));
    }
  }, [stock, editingId]);

  const resetForm = () => {
    setEditingId(null);
    setCode(getNextStockCode(stock));
    setTitle('');
    setCategory('Mid Premium');
    setPrice('');
    setOrigPrice('');
    setLevel('75');
    setMythics('15');
    setLoginType('Single Twitter');
    setHighlights('');
    setDescription('');
    setStatus('available');
    setFeatured(true);
    setImages([]);
    setFormError(null);
  };

  const startEdit = (item: StockItem) => {
    setEditingId(item.id);
    setCode(item.code);
    setTitle(item.title);
    setCategory(item.category);
    setPrice(String(item.price_inr));
    setOrigPrice(item.original_price_inr ? String(item.original_price_inr) : '');
    setLevel(String(item.level));
    setMythics(String(item.mythics));
    setLoginType(item.login_type);
    setHighlights(item.highlights.join(', '));
    setDescription(item.description);
    setStatus(item.status);
    setFeatured(item.featured);
    setImages(item.images || []);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setFormError(null);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        urls.push(await uploadStoreImage('stock-images', file));
      }
      setImages((prev) => [...prev, ...urls]);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    setFormError(null);
    const payload = {
      code: code.trim().toUpperCase(),
      title: title.trim(),
      category,
      price_inr: Number(price) || 0,
      original_price_inr: origPrice ? Number(origPrice) : null,
      level: Number(level) || 70,
      mythics: Number(mythics) || 0,
      login_type: loginType.trim(),
      highlights: highlights
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: description.trim(),
      images,
      status,
      featured,
      updated_at: new Date().toISOString(),
    };

    if (editingId) {
      const { error } = await supabase.from('stock').update(payload).eq('id', editingId);
      setSaving(false);
      if (error) {
        setFormError(error.message);
        return;
      }
      resetForm();
      await onSaved('Account updated.');
    } else {
      const { error } = await supabase.from('stock').insert(payload);
      setSaving(false);
      if (error) {
        setFormError(
          error.message.includes('stock_code_key')
            ? `Account code "${payload.code}" already exists. Use a unique code like ${getNextStockCode(stock)}.`
            : error.message
        );
        return;
      }
      resetForm();
      await onSaved('New account added to stock.');
    }
  };

  const quickStatus = async (id: string, next: StockStatus) => {
    if (!supabase) return;
    await supabase.from('stock').update({ status: next }).eq('id', id);
    await onSaved(`Marked as ${next}.`);
  };

  const quickPrice = async (item: StockItem) => {
    if (!supabase) return;
    const next = window.prompt(`Enter new price (INR) for ${item.code}:`, String(item.price_inr));
    if (next === null) return;
    const parsed = Number(next.replace(/\D/g, ''));
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    await supabase.from('stock').update({ price_inr: parsed }).eq('id', item.id);
    await onSaved(`Updated ${item.code} price to ${formatINR(parsed)}.`);
  };

  const removeStock = async (id: string) => {
    if (!supabase || !window.confirm('Delete this listing permanently?')) return;
    await supabase.from('stock').delete().eq('id', id);
    await onSaved('Listing deleted.');
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <form onSubmit={handleSubmit} className="card-glass rounded-2xl p-6 space-y-3 lg:col-span-1">
        <div className="flex items-center justify-between">
          <h2 className="font-head text-base font-bold text-white">
            {editingId ? `Editing ${code}` : 'Add New BGMI ID'}
          </h2>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-cyan-300 hover:underline">
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input required value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code (SP-005)" className="rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
          <select value={category} onChange={(e) => setCategory(e.target.value as StockCategory)} className="rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white">
            <option value="Budget">Budget</option>
            <option value="Mid Premium">Mid Premium</option>
            <option value="High Premium">High Premium</option>
            <option value="Offer Sale">Offer Sale</option>
          </select>
        </div>

        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title (e.g. M416 GLACIER MAX + PAGANI)" className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />

        <div className="grid grid-cols-2 gap-3">
          <input required type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price ₹" className="rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
          <input type="number" value={origPrice} onChange={(e) => setOrigPrice(e.target.value)} placeholder="Original ₹ (optional)" className="rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <input type="number" value={level} onChange={(e) => setLevel(e.target.value)} placeholder="Level" className="rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
          <input type="number" value={mythics} onChange={(e) => setMythics(e.target.value)} placeholder="Mythics" className="rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
          <select value={status} onChange={(e) => setStatus(e.target.value as StockStatus)} className="rounded-xl border border-white/10 bg-[#090B12] px-2 py-2 text-xs text-white">
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
            <option value="sold">Sold</option>
            <option value="hidden">Hidden</option>
          </select>
        </div>

        <input value={loginType} onChange={(e) => setLoginType(e.target.value)} placeholder="Login Bind (e.g. Single Twitter)" className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        <input value={highlights} onChange={(e) => setHighlights(e.target.value)} placeholder="Highlights (comma separated)" className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        <div className="flex items-center justify-between pt-1">
          <span className="text-[11px] font-semibold text-slate-400">Account Spec Pattern</span>
          <button
            type="button"
            onClick={() =>
              setDescription(
                `COLLECTION - 66\nMYTHIC - 150/300\nLEVEL - ${level}\n\n#MYTHICxOUTFIT\nX-SUIT / ULTIMATE SET\n\n#GUNLABS\nM416 GLACIER LVL 7 [MAX]\n\nLOGIN - ${loginType.toUpperCase()}`
              )
            }
            className="text-[11px] font-bold text-cyan-300 hover:underline"
          >
            + Insert Pattern Template
          </button>
        </div>
        <textarea rows={6} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="COLLECTION - 66&#10;MYTHIC - 150/300&#10;#GUNLABS..." className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 font-mono text-xs text-white" />

        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-cyan-400/40 bg-cyan-400/5 py-3 text-xs font-bold text-cyan-300 hover:bg-cyan-400/10">
          <UploadCloud className="h-4 w-4" />
          {uploading ? 'Uploading screenshots...' : `Upload Screenshots (${images.length} attached)`}
          <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => void handleImageUpload(e.target.files)} />
        </label>

        {images.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {images.map((url, idx) => (
              <div key={idx} className="relative h-12 w-12 overflow-hidden rounded-lg border border-white/20">
                <img src={url} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                  className="absolute right-0 top-0 bg-black/80 px-1 text-[10px] text-rose-300"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        <label className="flex items-center gap-2 text-xs text-slate-300">
          <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="accent-cyan-400" />
          Feature on Home Page
        </label>

        {formError && (
          <div className="rounded-xl border border-rose-400/30 bg-rose-500/15 p-3 text-xs font-medium text-rose-300">
            {formError}
          </div>
        )}

        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] py-2.5 text-sm font-extrabold text-black"
        >
          <Plus className="h-4 w-4" />
          {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Publish Account'}
        </button>
      </form>

      {/* Inventory Table */}
      <div className="space-y-3 lg:col-span-2">
        {stock.map((item) => (
          <div key={item.id} className="card-glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-head text-xs font-bold text-cyan-300">{item.code}</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-200">
                  {item.status}
                </span>
                <span className="text-xs text-slate-400">{item.category}</span>
              </div>
              <div className="mt-1 font-head text-sm font-bold text-white">{item.title}</div>
              <div className="mt-1 text-xs font-bold text-amber-300">
                {formatINR(item.price_inr)}{' '}
                <button
                  type="button"
                  onClick={() => void quickPrice(item)}
                  className="ml-2 text-[11px] font-semibold text-cyan-300 underline"
                >
                  Quick Price Edit
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={item.status}
                onChange={(e) => void quickStatus(item.id, e.target.value as StockStatus)}
                className="rounded-lg border border-white/15 bg-[#090B12] px-2.5 py-1.5 text-xs text-white"
              >
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="sold">Sold</option>
                <option value="hidden">Hidden</option>
              </select>
              <button type="button" onClick={() => startEdit(item)} className="rounded-lg border border-white/15 p-2 text-slate-300 hover:text-cyan-300">
                <Edit3 className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => void removeStock(item.id)} className="rounded-lg border border-white/15 p-2 text-slate-300 hover:text-rose-400">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------- 2. PROOFS MANAGER ----------------

function ProofsManager({ proofs, onSaved }: { proofs: { id: string; title: string; amount_inr?: number | null; deal_type: string; image_url: string; deal_date: string }[]; onSaved: (msg: string) => Promise<void> }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [dealType, setDealType] = useState('Account Sale');
  const [dealDate, setDealDate] = useState(new Date().toISOString().slice(0, 10));
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      setImageUrl(await uploadStoreImage('proof-images', file));
    } finally {
      setUploading(false);
    }
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase || !imageUrl) return;
    await supabase.from('proofs').insert({
      title: title.trim(),
      amount_inr: amount ? Number(amount) : null,
      deal_type: dealType,
      deal_date: dealDate,
      image_url: imageUrl,
    });
    setTitle('');
    setAmount('');
    setImageUrl('');
    await onSaved('Transaction proof published.');
  };

  const removeProof = async (id: string) => {
    if (!supabase || !window.confirm('Delete this proof?')) return;
    await supabase.from('proofs').delete().eq('id', id);
    await onSaved('Proof removed.');
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <form onSubmit={handleAdd} className="card-glass rounded-2xl p-6 space-y-3">
        <h2 className="font-head text-base font-bold text-white">Upload Deal Proof</h2>
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Proof Title (e.g. M416 Glacier ID Sold)" className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        <div className="grid grid-cols-2 gap-3">
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount ₹" className="rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
          <input type="date" value={dealDate} onChange={(e) => setDealDate(e.target.value)} className="rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
        <select value={dealType} onChange={(e) => setDealType(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white">
          <option value="Account Sale">Account Sale</option>
          <option value="Account Purchase">Account Purchase</option>
          <option value="Custom Sourcing">Custom Sourcing</option>
          <option value="Exchange">Exchange</option>
        </select>

        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-cyan-400/40 bg-cyan-400/5 py-3 text-xs font-bold text-cyan-300">
          <UploadCloud className="h-4 w-4" />
          {uploading ? 'Uploading...' : imageUrl ? 'Screenshot Uploaded ✓' : 'Upload Proof Screenshot'}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => void handleUpload(e.target.files?.[0])} />
        </label>

        <button type="submit" disabled={!imageUrl || uploading} className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] py-2.5 text-sm font-extrabold text-black disabled:opacity-50">
          Publish Proof
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
        {proofs.map((p) => (
          <div key={p.id} className="card-glass flex items-center justify-between gap-3 rounded-2xl p-3">
            <div className="flex items-center gap-3">
              <img src={p.image_url} alt={p.title} className="h-16 w-16 rounded-xl object-cover" />
              <div>
                <div className="font-head text-xs font-bold text-white line-clamp-1">{p.title}</div>
                <div className="text-[11px] text-slate-400">{p.deal_type} • {p.deal_date}</div>
                {p.amount_inr ? <div className="text-xs font-bold text-amber-300">{formatINR(p.amount_inr)}</div> : null}
              </div>
            </div>
            <button type="button" onClick={() => void removeProof(p.id)} className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-rose-400">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------- 3. REVIEWS MANAGER ----------------

function ReviewsManager({
  reviews,
  config,
  onSaved,
}: {
  reviews: { id: string; customer_name: string; rating: number; deal_tag: string; message: string; approved: boolean }[];
  config: StoreConfig;
  onSaved: (msg: string) => Promise<void>;
}) {
  const isEnabled = config.reviewsEnabled !== false;

  const toggleSection = async () => {
    if (!supabase) return;
    const next = !isEnabled;
    await supabase.from('site_settings').upsert({
      key: 'store_config',
      value: { ...config, reviewsEnabled: next },
      updated_at: new Date().toISOString(),
    });
    await onSaved(next ? 'Reviews section enabled on site.' : 'Reviews section completely shut off.');
  };

  const toggleApprove = async (id: string, current: boolean) => {
    if (!supabase) return;
    await supabase.from('reviews').update({ approved: !current }).eq('id', id);
    await onSaved(!current ? 'Review approved & published.' : 'Review hidden.');
  };

  const removeReview = async (id: string) => {
    if (!supabase || !window.confirm('Delete this review permanently?')) return;
    await supabase.from('reviews').delete().eq('id', id);
    await onSaved('Review deleted.');
  };

  return (
    <div className="space-y-4">
      <div className="card-glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
        <div>
          <div className="font-head text-sm font-bold text-white">
            Public Reviews Section (Spam Kill-Switch)
          </div>
          <p className="text-xs text-slate-400">
            Shut off the entire Reviews page & Home preview if there is spam or unwanted feedback.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void toggleSection()}
          className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
            isEnabled
              ? 'border border-emerald-400/40 bg-emerald-500/20 text-emerald-300 hover:bg-rose-500/20 hover:text-rose-300 hover:border-rose-400/40'
              : 'border border-rose-400/40 bg-rose-500/20 text-rose-300 hover:bg-emerald-500/20 hover:text-emerald-300'
          }`}
        >
          {isEnabled ? 'Reviews: ON (Click to Shut Off)' : 'Reviews: OFF (Click to Re-enable)'}
        </button>
      </div>

      {reviews.map((r) => (
        <div key={r.id} className="card-glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">{r.customer_name}</span>
              <span className="text-xs text-cyan-300">({r.deal_tag})</span>
              <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${r.approved ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                {r.approved ? 'Approved' : 'Pending'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-300">{r.message}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void toggleApprove(r.id, r.approved)}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300"
            >
              <Check className="h-3.5 w-3.5" />
              {r.approved ? 'Hide' : 'Approve'}
            </button>
            <button type="button" onClick={() => void removeReview(r.id)} className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-rose-400">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ---------------- 4. UPDATES MANAGER ----------------

function UpdatesManager({ updates, onSaved }: { updates: { id: string; tag: string; title: string; body: string }[]; onSaved: (msg: string) => Promise<void> }) {
  const [tag, setTag] = useState('Stock Drop');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    await supabase.from('updates').insert({ tag, title: title.trim(), body: body.trim(), published: true });
    setTitle('');
    setBody('');
    await onSaved('Update posted.');
  };

  const removeUpdate = async (id: string) => {
    if (!supabase) return;
    await supabase.from('updates').delete().eq('id', id);
    await onSaved('Update deleted.');
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <form onSubmit={handleAdd} className="card-glass rounded-2xl p-6 space-y-3">
        <h2 className="font-head text-base font-bold text-white">Post Store Update</h2>
        <input value={tag} onChange={(e) => setTag(e.target.value)} placeholder="Tag (Stock Drop / Alert)" className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Update Title" className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        <textarea required rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write announcement..." className="w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] py-2.5 text-sm font-extrabold text-black">
          Publish Update
        </button>
      </form>

      <div className="space-y-3 lg:col-span-2">
        {updates.map((u) => (
          <div key={u.id} className="card-glass flex items-start justify-between gap-4 rounded-2xl p-4">
            <div>
              <span className="rounded bg-cyan-400/15 px-2 py-0.5 text-[10px] font-bold text-cyan-300">{u.tag}</span>
              <div className="mt-1 font-head text-sm font-bold text-white">{u.title}</div>
              <p className="mt-1 text-xs text-slate-400">{u.body}</p>
            </div>
            <button type="button" onClick={() => void removeUpdate(u.id)} className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-rose-400">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------- 5. STORE SETTINGS MANAGER ----------------

function SettingsManager({ config, onSaved }: { config: StoreConfig; onSaved: (msg: string) => Promise<void> }) {
  const [form, setForm] = useState<StoreConfig>(config);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    await supabase.from('site_settings').upsert({
      key: 'store_config',
      value: form,
      updated_at: new Date().toISOString(),
    });
    setSaving(false);
    await onSaved('Store settings updated.');
  };

  return (
    <form onSubmit={handleSave} className="card-glass max-w-3xl rounded-2xl p-6 space-y-4">
      <h2 className="font-head text-lg font-bold text-white">Store Links, Notice & Branding</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-xs text-slate-400">Brand Name</label>
          <input value={form.brandName} onChange={(e) => setForm({ ...form, brandName: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-400">Deals Count Badge</label>
          <input value={form.dealsCount} onChange={(e) => setForm({ ...form, dealsCount: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-400">Telegram Owner Handle (no @)</label>
          <input value={form.telegramOwner} onChange={(e) => setForm({ ...form, telegramOwner: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-400">WhatsApp Number (with 91, e.g. 919876543210)</label>
          <input value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-400">Telegram Stock Channel URL</label>
          <input value={form.telegramChannel} onChange={(e) => setForm({ ...form, telegramChannel: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-400">Telegram Proof Channel URL</label>
          <input value={form.telegramProofs} onChange={(e) => setForm({ ...form, telegramProofs: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-400">Instagram Handle</label>
          <input value={form.instagramHandle} onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
        <div>
          <label className="text-xs text-slate-400">YouTube Handle</label>
          <input value={form.youtubeHandle} onChange={(e) => setForm({ ...form, youtubeHandle: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
        </div>
      </div>

      <div>
        <label className="text-xs text-slate-400">Top Announcement Banner</label>
        <input value={form.noticeBanner} onChange={(e) => setForm({ ...form, noticeBanner: e.target.value })} className="mt-1 w-full rounded-xl border border-white/10 bg-[#090B12] px-3 py-2 text-sm text-white" />
      </div>

      <label className="flex items-center gap-2 text-xs font-semibold text-slate-300">
        <input
          type="checkbox"
          checked={form.reviewsEnabled !== false}
          onChange={(e) => setForm({ ...form, reviewsEnabled: e.target.checked })}
          className="h-4 w-4 accent-cyan-400"
        />
        Show Customer Reviews Section on Website
      </label>

      <button type="submit" disabled={saving} className="rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F5D061] px-6 py-2.5 text-sm font-extrabold text-black">
        {saving ? 'Saving...' : 'Save Store Settings'}
      </button>
    </form>
  );
}
