import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Plus, Search } from 'lucide-react';
import type { Client, Project, View, Workspace } from './lib/types';
import { seedWorkspace } from './lib/seed';
import { Brand, MobileNav, Sidebar } from './components/Sidebar';
import { Modal, primaryButtonClass } from './components/ui';
import { ClientForm, ProjectForm } from './components/forms';
import { Dashboard } from './views/Dashboard';
import { Clients } from './views/Clients';
import { Projects } from './views/Projects';
import { Invoices } from './views/Invoices';

const STORAGE_KEY = 'clientflow-react-v1';

const HEADINGS: Record<View, { title: string; subtitle: string }> = {
  dashboard: { title: 'Overview', subtitle: 'Earnings, deadlines and project health in one place.' },
  clients: { title: 'Clients', subtitle: 'Every client, what was billed, and what has been received.' },
  projects: { title: 'Projects', subtitle: 'Track status, progress and deadlines across all work.' },
  invoices: { title: 'Invoices', subtitle: 'Mark an invoice paid and the overview updates instantly.' },
};

function loadWorkspace(): Workspace {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Workspace;
  } catch {
    // Corrupted storage falls back to sample data.
  }
  return seedWorkspace();
}

export default function App() {
  const [workspace, setWorkspace] = useState<Workspace>(loadWorkspace);
  const [view, setView] = useState<View>('dashboard');
  const [clientQuery, setClientQuery] = useState('');
  const [modal, setModal] = useState<'client' | 'project' | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
  }, [workspace]);

  function showToast(message: string) {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }

  function addClient(client: Omit<Client, 'id'>) {
    setWorkspace((prev) => ({
      ...prev,
      clients: [...prev.clients, { ...client, id: `c${Date.now()}` }],
    }));
    setModal(null);
    showToast(`${client.name} added to clients.`);
  }

  function addProject(project: Omit<Project, 'id'>) {
    setWorkspace((prev) => ({
      ...prev,
      projects: [...prev.projects, { ...project, id: `p${Date.now()}` }],
    }));
    setModal(null);
    showToast(`Project "${project.title}" created.`);
  }

  function markPaid(invoiceId: string) {
    setWorkspace((prev) => ({
      ...prev,
      invoices: prev.invoices.map((invoice) =>
        invoice.id === invoiceId
          ? { ...invoice, status: 'Paid' as const, paidAt: new Date().toISOString().slice(0, 10) }
          : invoice,
      ),
    }));
    showToast(`${invoiceId} marked as paid. Overview updated.`);
  }

  function resetData() {
    setWorkspace(seedWorkspace());
    setClientQuery('');
    showToast('Sample data restored.');
  }

  const heading = HEADINGS[view];

  return (
    <div className="min-h-screen">
      <Sidebar
        view={view}
        counts={{
          dashboard: 0,
          clients: workspace.clients.length,
          projects: workspace.projects.length,
          invoices: workspace.invoices.length,
        }}
        onNavigate={setView}
        onReset={resetData}
      />

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
            <div className="lg:hidden">
              <Brand />
            </div>
            <label className="relative ml-auto hidden sm:block">
              <Search size={15} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-faint" />
              <span className="sr-only">Search clients</span>
              <input
                value={clientQuery}
                onChange={(event) => {
                  setClientQuery(event.target.value);
                  if (event.target.value) setView('clients');
                }}
                placeholder="Search clients"
                className="w-52 rounded-lg border border-line-strong bg-surface py-2 pl-8 pr-3 text-sm outline-none transition placeholder:text-faint focus:border-accent focus:ring-2 focus:ring-accent/20"
              />
            </label>
            <button type="button" onClick={() => setModal('project')} className={`${primaryButtonClass} ml-auto sm:ml-0`}>
              <Plus size={15} /> New project
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
          <div className="mb-5 space-y-4">
            <div>
              <h1 className="text-[22px] font-semibold tracking-tight text-ink">{heading.title}</h1>
              <p className="mt-1 text-sm text-muted">{heading.subtitle}</p>
            </div>
            <MobileNav view={view} onNavigate={setView} />
          </div>

          {view === 'dashboard' ? <Dashboard workspace={workspace} onNavigate={setView} /> : null}
          {view === 'clients' ? (
            <Clients
              workspace={workspace}
              query={clientQuery}
              onQueryChange={setClientQuery}
              onAdd={() => setModal('client')}
            />
          ) : null}
          {view === 'projects' ? <Projects workspace={workspace} onAdd={() => setModal('project')} /> : null}
          {view === 'invoices' ? <Invoices workspace={workspace} onMarkPaid={markPaid} /> : null}

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-faint">
            <p>ClientFlow · React, TypeScript, Vite and Tailwind CSS</p>
            <button type="button" onClick={resetData} className="font-medium text-muted transition hover:text-ink lg:hidden">
              Reset sample data
            </button>
          </footer>
        </main>
      </div>

      {modal === 'client' ? (
        <Modal title="Add client" subtitle="Saved locally in this browser." onClose={() => setModal(null)}>
          <ClientForm onSave={addClient} onCancel={() => setModal(null)} />
        </Modal>
      ) : null}
      {modal === 'project' ? (
        <Modal title="Add project" subtitle="Set a deadline and amount to track it on the overview." onClose={() => setModal(null)}>
          <ProjectForm clients={workspace.clients} onSave={addProject} onCancel={() => setModal(null)} />
        </Modal>
      ) : null}

      {toast ? (
        <div
          role="status"
          className="animate-toast-in fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 size={16} className="text-emerald-300" />
          {toast}
        </div>
      ) : null}
    </div>
  );
}
