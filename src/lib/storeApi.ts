import {
  DEFAULT_STORE_CONFIG,
  SEED_PROOFS,
  SEED_REVIEWS,
  SEED_STOCK,
  SEED_UPDATES,
} from '../data/seedData';
import type { ProofItem, ReviewItem, StockItem, StoreConfig, UpdateItem } from '../types/store';
import { maskSensitiveReviewText } from './format';
import { isSupabaseConfigured, supabase } from './supabase';

export async function fetchStoreConfig(): Promise<StoreConfig> {
  if (!isSupabaseConfigured || !supabase) return DEFAULT_STORE_CONFIG;
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'store_config')
    .maybeSingle();

  if (error || !data?.value) return DEFAULT_STORE_CONFIG;
  return { ...DEFAULT_STORE_CONFIG, ...(data.value as Partial<StoreConfig>) };
}

export async function fetchStock(includeHidden = false): Promise<StockItem[]> {
  if (!isSupabaseConfigured || !supabase) return SEED_STOCK;
  let query = supabase.from('stock').select('*').order('featured', { ascending: false }).order('created_at', { ascending: false });
  if (!includeHidden) {
    query = query.neq('status', 'hidden');
  }
  const { data, error } = await query;
  if (error || !data) return SEED_STOCK;
  return data as StockItem[];
}

export async function fetchProofs(): Promise<ProofItem[]> {
  if (!isSupabaseConfigured || !supabase) return SEED_PROOFS;
  const { data, error } = await supabase
    .from('proofs')
    .select('*')
    .order('deal_date', { ascending: false })
    .order('created_at', { ascending: false });
  if (error || !data) return SEED_PROOFS;
  return data as ProofItem[];
}

export async function fetchReviews(includePending = false): Promise<ReviewItem[]> {
  if (!isSupabaseConfigured || !supabase) return SEED_REVIEWS;
  let query = supabase.from('reviews').select('*').order('created_at', { ascending: false });
  if (!includePending) {
    query = query.eq('approved', true);
  }
  const { data, error } = await query;
  if (error || !data) return SEED_REVIEWS;
  return data as ReviewItem[];
}

export async function submitPublicReview(payload: {
  customer_name: string;
  rating: number;
  deal_tag: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      error: 'Connect Supabase in .env to accept live customer feedback submissions.',
    };
  }
  const sanitizedMessage = maskSensitiveReviewText(payload.message.trim());
  const { error } = await supabase.from('reviews').insert({
    customer_name: payload.customer_name.trim(),
    rating: Math.min(5, Math.max(1, payload.rating)),
    deal_tag: payload.deal_tag.trim() || 'Verified Buyer',
    message: sanitizedMessage,
    approved: false,
  });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function fetchUpdates(includeUnpublished = false): Promise<UpdateItem[]> {
  if (!isSupabaseConfigured || !supabase) return SEED_UPDATES;
  let query = supabase.from('updates').select('*').order('created_at', { ascending: false });
  if (!includeUnpublished) {
    query = query.eq('published', true);
  }
  const { data, error } = await query;
  if (error || !data) return SEED_UPDATES;
  return data as UpdateItem[];
}

// ---------------- ADMIN MUTATIONS (Protected by Supabase Auth + RLS) ----------------

export async function checkIsAdmin(): Promise<{ isAdmin: boolean; email: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { isAdmin: false, email: null };
  }
  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData.session?.user;
  if (!user) return { isAdmin: false, email: null };

  const { data, error } = await supabase
    .from('admin_users')
    .select('user_id, email')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !data) return { isAdmin: false, email: user.email ?? null };
  return { isAdmin: true, email: data.email };
}

export async function uploadStoreImage(
  bucket: 'stock-images' | 'proof-images' | 'update-images',
  file: File
): Promise<string> {
  if (!supabase) throw new Error('Supabase is not configured');
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(safeName, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw new Error(error.message);
  const { data } = supabase.storage.from(bucket).getPublicUrl(safeName);
  return data.publicUrl;
}
