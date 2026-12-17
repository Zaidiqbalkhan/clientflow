import { FolderKanban, LayoutDashboard, ReceiptText, RotateCcw, Users } from 'lucide-react';
import type { View } from '../lib/types';

const NAV: { view: View; label: string; icon: typeof LayoutDashboard }[] = [
  { view: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { view: 'clients', label: 'Clients', icon: Users },
  { view: 'projects', label: 'Projects', icon: FolderKanban },
  { view: 'invoices', label: 'Invoices', icon: ReceiptText },
];

export function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-accent text-[15px] font-semibold text-white">
        C
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-semibold tracking-tight text-ink">ClientFlow</span>
        <span className="block text-[11px] text-muted">Freelance workspace</span>
      </span>
    </div>
  );
}

export function Sidebar({
  view,
  counts,
  onNavigate,
  onReset,
}: {
  view: View;
  counts: Record<View, number>;
  onNavigate: (view: View) => void;
  onReset: () => void;
}) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-line bg-surface lg:flex">
      <div className="px-5 pb-5 pt-6">
        <Brand />
      </div>
      <nav className="flex-1 px-3" aria-label="Primary">
        <p className="px-2 pb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-faint">Workspace</p>
        <ul className="space-y-0.5">
          {NAV.map(({ view: itemView, label, icon: Icon }) => {
            const active = view === itemView;
            return (
              <li key={itemView}>
                <button
                  type="button"
                  onClick={() => onNavigate(itemView)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 ${
                    active
                      ? 'bg-accent-soft font-medium text-accent'
                      : 'text-ink-soft hover:bg-paper hover:text-ink'
                  }`}
                >
                  <Icon size={17} strokeWidth={active ? 2.2 : 1.9} />
                  <span className="flex-1 text-left">{label}</span>
                  {itemView !== 'dashboard' ? (
                    <span className={`text-xs tabular-nums ${active ? 'text-accent' : 'text-faint'}`}>
                      {counts[itemView]}
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="border-t border-line px-5 py-4">
        <p className="text-xs leading-relaxed text-muted">
          Data is stored locally in this browser. No account, no server.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-soft transition hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
        >
          <RotateCcw size={13} /> Reset sample data
        </button>
      </div>
    </aside>
  );
}

export function MobileNav({
  view,
  onNavigate,
}: {
  view: View;
  onNavigate: (view: View) => void;
}) {
  return (
    <nav className="flex gap-1 overflow-x-auto pb-1 lg:hidden" aria-label="Primary">
      {NAV.map(({ view: itemView, label, icon: Icon }) => {
        const active = view === itemView;
        return (
          <button
            key={itemView}
            type="button"
            onClick={() => onNavigate(itemView)}
            aria-current={active ? 'page' : undefined}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] transition ${
              active ? 'bg-accent font-medium text-white' : 'border border-line-strong bg-surface text-ink-soft'
            }`}
          >
            <Icon size={14} /> {label}
          </button>
        );
      })}
    </nav>
  );
}
