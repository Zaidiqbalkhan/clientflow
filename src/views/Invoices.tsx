import { Check } from 'lucide-react';
import type { Workspace } from '../lib/types';
import { formatDate, formatPKR } from '../lib/format';
import { Avatar, StatusPill, secondaryButtonClass } from '../components/ui';
import { isOverdue } from './Dashboard';

export function Invoices({
  workspace,
  onMarkPaid,
}: {
  workspace: Workspace;
  onMarkPaid: (invoiceId: string) => void;
}) {
  const { clients, invoices } = workspace;
  const clientName = (id: string) => clients.find((c) => c.id === id)?.name ?? 'Unknown client';
  const sorted = [...invoices].sort((a, b) => {
    const rank = (i: (typeof invoices)[number]) => (isOverdue(i) ? 0 : i.status === 'Pending' ? 1 : 2);
    return rank(a) - rank(b) || a.dueDate.localeCompare(b.dueDate);
  });
  const pendingTotal = invoices.filter((i) => i.status === 'Pending').reduce((s, i) => s + i.amount, 0);

  return (
    <section className="rounded-xl border border-line bg-surface" aria-label="Invoices">
      <header className="flex flex-wrap items-baseline gap-3 px-5 pt-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold tracking-tight text-ink">All invoices</h2>
          <p className="mt-0.5 text-[13px] text-muted">Overdue invoices are flagged automatically</p>
        </div>
        <p className="text-[13px] text-muted">
          Outstanding <span className="font-semibold tabular-nums text-ink">{formatPKR(pendingTotal)}</span>
        </p>
      </header>

      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-y border-line text-left text-[11px] uppercase tracking-[0.08em] text-faint">
              <th className="px-5 py-2.5 font-medium">Invoice</th>
              <th className="px-3 py-2.5 font-medium">Client</th>
              <th className="px-3 py-2.5 font-medium">Due date</th>
              <th className="px-3 py-2.5 font-medium">Status</th>
              <th className="px-3 py-2.5 text-right font-medium">Amount</th>
              <th className="px-5 py-2.5 text-right font-medium"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {sorted.map((invoice) => {
              const overdue = isOverdue(invoice);
              return (
                <tr key={invoice.id} className="transition hover:bg-paper/60">
                  <td className="px-5 py-3">
                    <p className="font-medium tabular-nums text-ink">{invoice.id}</p>
                    <p className="mt-0.5 text-[13px] text-muted">{invoice.description}</p>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={clientName(invoice.clientId)} />
                      <span className="text-ink-soft">{clientName(invoice.clientId)}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 tabular-nums text-ink-soft">{formatDate(invoice.dueDate)}</td>
                  <td className="px-3 py-3">
                    <StatusPill label={overdue ? 'Overdue' : invoice.status} />
                  </td>
                  <td className="px-3 py-3 text-right font-medium tabular-nums text-ink">{formatPKR(invoice.amount)}</td>
                  <td className="px-5 py-3 text-right">
                    {invoice.status === 'Pending' ? (
                      <button
                        type="button"
                        data-pay={invoice.id}
                        onClick={() => onMarkPaid(invoice.id)}
                        className={secondaryButtonClass}
                      >
                        <Check size={14} /> Mark paid
                      </button>
                    ) : (
                      <span className="text-[13px] text-muted">
                        Paid {invoice.paidAt ? formatDate(invoice.paidAt) : ''}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
