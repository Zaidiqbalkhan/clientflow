import { Plus, Search } from 'lucide-react';
import type { Workspace } from '../lib/types';
import { formatPKR } from '../lib/format';
import { Avatar, EmptyState, primaryButtonClass } from '../components/ui';

export function Clients({
  workspace,
  query,
  onQueryChange,
  onAdd,
}: {
  workspace: Workspace;
  query: string;
  onQueryChange: (value: string) => void;
  onAdd: () => void;
}) {
  const { clients, projects, invoices } = workspace;
  const term = query.trim().toLowerCase();
  const visible = clients.filter((client) =>
    [client.name, client.business, client.city].some((field) => field.toLowerCase().includes(term)),
  );

  return (
    <section className="rounded-xl border border-line bg-surface" aria-label="Clients">
      <header className="flex flex-wrap items-center gap-3 px-5 pt-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold tracking-tight text-ink">All clients</h2>
          <p className="mt-0.5 text-[13px] text-muted">{clients.length} clients in this workspace</p>
        </div>
        <label className="relative">
          <Search size={15} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-faint" />
          <span className="sr-only">Search clients</span>
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search name, business, city"
            className="w-64 rounded-lg border border-line-strong bg-surface py-2 pl-8 pr-3 text-sm outline-none transition placeholder:text-faint focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </label>
        <button type="button" onClick={onAdd} className={primaryButtonClass}>
          <Plus size={15} /> Add client
        </button>
      </header>

      {visible.length === 0 ? (
        <EmptyState title="No clients match your search" hint="Try a different name, business or city." />
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[680px] text-sm">
            <thead>
              <tr className="border-y border-line text-left text-[11px] uppercase tracking-[0.08em] text-faint">
                <th className="px-5 py-2.5 font-medium">Client</th>
                <th className="px-3 py-2.5 font-medium">City</th>
                <th className="px-3 py-2.5 font-medium">Projects</th>
                <th className="px-3 py-2.5 text-right font-medium">Billed</th>
                <th className="px-5 py-2.5 text-right font-medium">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visible.map((client) => {
                const clientInvoices = invoices.filter((i) => i.clientId === client.id);
                const billed = clientInvoices.reduce((s, i) => s + i.amount, 0);
                const received = clientInvoices
                  .filter((i) => i.status === 'Paid')
                  .reduce((s, i) => s + i.amount, 0);
                return (
                  <tr key={client.id} className="transition hover:bg-paper/60">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={client.name} />
                        <div className="min-w-0">
                          <p className="font-medium text-ink">{client.name}</p>
                          <p className="truncate text-[13px] text-muted">{client.business}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-ink-soft">{client.city}</td>
                    <td className="px-3 py-3 tabular-nums text-ink-soft">
                      {projects.filter((p) => p.clientId === client.id).length}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-ink-soft">{formatPKR(billed)}</td>
                    <td className="px-5 py-3 text-right font-medium tabular-nums text-ink">{formatPKR(received)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
