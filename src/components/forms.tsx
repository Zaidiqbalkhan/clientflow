import { useState, type FormEvent } from 'react';
import type { Client, Project, ProjectStatus } from '../lib/types';
import { Field, inputClass, primaryButtonClass, secondaryButtonClass } from './ui';

export function ClientForm({
  onSave,
  onCancel,
}: {
  onSave: (client: Omit<Client, 'id'>) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [city, setCity] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Client name is required.';
    if (!business.trim()) next.business = 'Business name is required.';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({ name: name.trim(), business: business.trim(), city: city.trim() || '—', email: email.trim() });
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field label="Client name" error={errors.name}>
        <input autoFocus className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Fatima Noor" />
      </Field>
      <Field label="Business" error={errors.business}>
        <input className={inputClass} value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="e.g. Noor Boutique" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="City">
          <input className={inputClass} value={city} onChange={(e) => setCity(e.target.value)} placeholder="Lahore" />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@business.pk" />
        </Field>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <button type="button" className={secondaryButtonClass} onClick={onCancel}>Cancel</button>
        <button type="submit" className={primaryButtonClass}>Add client</button>
      </div>
    </form>
  );
}

export function ProjectForm({
  clients,
  onSave,
  onCancel,
}: {
  clients: Client[];
  onSave: (project: Omit<Project, 'id'>) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState('');
  const [clientId, setClientId] = useState(clients[0]?.id ?? '');
  const [status, setStatus] = useState<ProjectStatus>('In Progress');
  const [deadline, setDeadline] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 14);
    return date.toISOString().slice(0, 10);
  });
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!title.trim()) next.title = 'Project title is required.';
    if (!clientId) next.clientId = 'Choose a client.';
    if (!deadline) next.deadline = 'Choose a deadline.';
    const value = Number(amount);
    if (!amount || Number.isNaN(value) || value <= 0) next.amount = 'Enter an amount in PKR.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    onSave({
      title: title.trim(),
      clientId,
      status,
      deadline,
      amount: Math.round(value),
      progress: status === 'Completed' ? 100 : status === 'Review' ? 90 : 10,
    });
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field label="Project title" error={errors.title}>
        <input autoFocus className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Boutique e-commerce store" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Client" error={errors.clientId}>
          <select className={inputClass} value={clientId} onChange={(e) => setClientId(e.target.value)}>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>{client.name}</option>
            ))}
          </select>
        </Field>
        <Field label="Status">
          <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value as ProjectStatus)}>
            <option>In Progress</option>
            <option>Review</option>
            <option>Completed</option>
          </select>
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Deadline" error={errors.deadline}>
          <input type="date" className={inputClass} value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        </Field>
        <Field label="Amount (PKR)" error={errors.amount}>
          <input inputMode="numeric" className={inputClass} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="85000" />
        </Field>
      </div>
      <div className="flex justify-end gap-2 pt-1">
        <button type="button" className={secondaryButtonClass} onClick={onCancel}>Cancel</button>
        <button type="submit" className={primaryButtonClass}>Add project</button>
      </div>
    </form>
  );
}
