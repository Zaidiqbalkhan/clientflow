import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { ProjectStatus, Workspace } from '../lib/types';
import { deadlineLabel, formatDate, formatPKR } from '../lib/format';
import { EmptyState, StatusPill, primaryButtonClass } from '../components/ui';

const FILTERS: ('All' | ProjectStatus)[] = ['All', 'In Progress', 'Review', 'Completed'];

export function Projects({
  workspace,
  onAdd,
}: {
  workspace: Workspace;
  onAdd: () => void;
}) {
  const [filter, setFilter] = useState<'All' | ProjectStatus>('All');
  const { clients, projects } = workspace;
  const clientName = (id: string) => clients.find((c) => c.id === id)?.name ?? 'Unknown client';
  const visible = projects
    .filter((project) => filter === 'All' || project.status === filter)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  return (
    <section className="rounded-xl border border-line bg-surface" aria-label="Projects">
      <header className="flex flex-wrap items-center gap-3 px-5 pt-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold tracking-tight text-ink">All projects</h2>
          <p className="mt-0.5 text-[13px] text-muted">
            {projects.filter((p) => p.status !== 'Completed').length} active ·{' '}
            {projects.filter((p) => p.status === 'Completed').length} completed
          </p>
        </div>
        <div className="flex rounded-lg border border-line-strong bg-paper p-0.5" role="group" aria-label="Filter by status">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-md px-2.5 py-1 text-[13px] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 ${
                filter === item ? 'bg-surface font-medium text-ink shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <button type="button" onClick={onAdd} className={primaryButtonClass}>
          <Plus size={15} /> Add project
        </button>
      </header>

      {visible.length === 0 ? (
        <EmptyState title={`No ${filter.toLowerCase()} projects`} hint="Projects with this status will appear here." />
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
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
              {visible.map((project) => (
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
                  <td className="px-3 py-3">
                    <span className="tabular-nums text-ink-soft">{formatDate(project.deadline)}</span>
                    {project.status !== 'Completed' ? (
                      <span className="block text-xs text-muted">{deadlineLabel(project.deadline)}</span>
                    ) : null}
                  </td>
                  <td className="px-5 py-3 text-right font-medium tabular-nums text-ink">{formatPKR(project.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
