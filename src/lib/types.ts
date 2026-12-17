export type ProjectStatus = 'In Progress' | 'Review' | 'Completed';
export type InvoiceStatus = 'Paid' | 'Pending';
export type View = 'dashboard' | 'clients' | 'projects' | 'invoices';

export interface Client {
  id: string;
  name: string;
  business: string;
  city: string;
  email: string;
}

export interface Project {
  id: string;
  title: string;
  clientId: string;
  status: ProjectStatus;
  deadline: string; // ISO date
  amount: number; // PKR
  progress: number; // 0–100
}

export interface Invoice {
  id: string;
  clientId: string;
  description: string;
  amount: number; // PKR
  dueDate: string; // ISO date
  status: InvoiceStatus;
  paidAt?: string; // ISO date, set when paid
}

export interface Workspace {
  clients: Client[];
  projects: Project[];
  invoices: Invoice[];
}
