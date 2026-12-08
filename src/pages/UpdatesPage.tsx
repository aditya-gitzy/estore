import { Bell, Calendar } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function UpdatesPage() {
  const { updates } = useStore();
  const visible = updates.filter((u) => u.published);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="text-xs font-bold tracking-widest text-cyan-300 uppercase">
        Announcements
      </div>
      <h1 className="mt-1 font-head text-3xl font-black text-white">Store Updates & Alerts</h1>
      <p className="mt-2 text-sm text-slate-400">
        Latest stock drops, BGMI news, and official store notices.
      </p>

      <div className="mt-8 space-y-6">
        {visible.length === 0 ? (
          <div className="card-glass rounded-2xl p-10 text-center text-sm text-slate-400">
            <Bell className="mx-auto mb-2 h-6 w-6 text-slate-500" />
            No updates posted yet.
          </div>
        ) : (
          visible.map((u) => (
            <article key={u.id} className="card-glass overflow-hidden rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-cyan-400/15 px-3 py-1 text-xs font-bold text-cyan-300 border border-cyan-400/30">
                  {u.tag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(u.created_at).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <h2 className="mt-4 font-head text-xl font-bold text-white">{u.title}</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">
                {u.body}
              </p>

              {u.image_url && (
                <img
                  src={u.image_url}
                  alt={u.title}
                  className="mt-4 max-h-96 w-full rounded-xl border border-white/10 object-cover"
                  loading="lazy"
                />
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
