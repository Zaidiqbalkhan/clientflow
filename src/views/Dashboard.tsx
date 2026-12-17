import { AlertCircle, ArrowRight, CalendarClock, FolderKanban, Hourglass, Wallet } from 'lucide-react';
import type { View, Workspace } from '../lib/types';
import { deadlineLabel, formatDate, formatPKR } from '../lib/format';
import { RevenueChart } from '../components/RevenueChart';
import { StatusPill } from '../components/ui';

export function isOverdue(invoice: Workspace['invoices'][number]): boolean {
  return invoice.status === 'Pending' && invoice.dueDate < new Date().toISOString().slice(0, 10);
}

export function Dashboard({
  workspace,
  onNavigate,
}: {
  workspace: Workspace;
  onNavigate: (view: View) => void;
}) {
  const { clients, projects, invoices } = workspace;
  const clientName = (id: string) => clients.find((c) => c.id === id)?.name ?? 'Unknown client';

  const earned = invoices.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);
  const pending = invoices.filter((i) => i.status === 'Pending').reduce((s, i) => s + i.amount, 0);
  const overdue = invoices.filter(isOverdue);
  const active = projects.filter((p) => p.status !== 'Completed');
  const deadlines = [...active].sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 5);
  const recentProjects = [...projects]
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 5);

  const kpis = [
    { label: 'Total earned', value: formatPKR(earned), hint: 'Paid invoices to date', icon: Wallet, testId: 'kpi-earned' },
    { label: 'Pending payments', value: formatPKR(pending), hint: `${invoices.filter((i) => i.status === 'Pending').length} invoices awaiting payment`, icon: Hourglass, testId: 'kpi-pending' },
    { label: 'Active projects', value: String(active.length), hint: `${projects.filter((p) => p.status === 'Review').length} in review`, icon: FolderKanban, testId: 'kpi-active' },
    {
      label: 'Overdue invoices',
      value: String(overdue.length),
      hint: overdue.length ? `${formatPKR(overdue.reduce((s, i) => s + i.amount, 0))} past due` : 'Nothing past due',
      icon: AlertCircle,
      testId: 'kpi-overdue',
    },
  ];

  return (
    <div className="space-y-4">
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4" aria-label="Summary">
        {kpis.map(({ label, value, hint, icon: Icon, testId }) => (
          <article key={label} data-testid={testId} className="rounded-xl border border-line bg-surface px-5 py-4">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{label}</p>
              <Icon size={16} className="text-faint" />
            </div>
            <p className="mt-2 text-[26px] font-semibold leading-none tracking-tight tabular-nums text-ink">{value}</p>
            <p className="mt-2 text-[13px] text-muted">{hint}</p>
          </article>
        ))}
      </section>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart invoices={invoices} />
        </div>
        <section className="rounded-xl border border-line bg-surface" aria-label="Upcoming deadlines">
          <header className="flex items-center justify-between px-5 pt-4">
            <div>
              <h2 className="text-sm font-semibold tracking-tight text-ink">Upcoming deadlines</h2>
              <p className="mt-0.5 text-[13px] text-muted">Active projects, soonest first</p>
            </div>
            <CalendarClock size={16} className="text-faint" />
          </header>
          <ul className="mt-2 divide-y divide-line px-5">
            {deadlines.map((project) => (
              <li key={project.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">{project.title}</p>
                  <p className="mt-0.5 text-[13px] text-muted">
                    {clientName(project.clientId)} · {formatDate(project.deadline)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${
                    deadlineLabel(project.deadline).includes('overdue') || deadlineLabel(project.deadline) === 'Due today'
                      ? 'bg-red-50 text-red-700 ring-red-200'
                      : 'bg-paper text-ink-soft ring-line-strong'
                  }`}
                >
                  {deadlineLabel(project.deadline)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-xl border border-line bg-surface" aria-label="Projects">
        <header className="flex items-center justify-between px-5 pt-4">
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-ink">Projects</h2>
            <p className="mt-0.5 text-[13px] text-muted">Status, progress and value at a glance</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-accent transition hover:text-accent-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
          >
            View all <ArrowRight size={14} />
          </button>
        </header>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-y border-line text-left text-[11px] uppercase tracking-[0.08em] text-faint">
                <th className="px-5 py-2.5 font-medium">Project</th>
                <th className="px-3 py-2.5 font-medium">Status</th>
                <th className="px-3 py-2.5 font-medium">Progress</th>
                <th className="px-3 py-2.5 font-medium">Deadline</th>
                <th className="px-5 py-2.5 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {recentProjects.map((project) => (
                <tr key={project.id} className="transition hover:bg-paper/60">
                  <td className="px-5 py-3">
                    <p className="font-medium text-ink">{project.title}</p>
                    <p className="mt-0.5 text-[13px] text-muted">{clientName(project.clientId)}</p>
                  </td>
                  <td className="px-3 py-3"><StatusPill label={project.status} /></td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-line">
                        <div className="h-full rounded-full bg-accent" style={{ width: `${project.progress}%` }} />
                      </div>
                      <span className="text-xs tabular-nums text-muted">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 tabular-nums text-ink-soft">{formatDate(project.deadline)}</td>
                  <td className="px-5 py-3 text-right font-medium tabular-nums text-ink">{formatPKR(project.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
