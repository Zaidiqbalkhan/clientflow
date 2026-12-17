import type { Workspace } from './types';

/** ISO date `offset` days from today, so sample deadlines always look current. */
function daysFromNow(offset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function seedWorkspace(): Workspace {
  return {
    clients: [
      { id: 'c1', name: 'Fatima Noor', business: 'Noor Boutique', city: 'Lahore', email: 'fatima@noorboutique.pk' },
      { id: 'c2', name: 'Ahmed Raza', business: 'Raza Electronics', city: 'Karachi', email: 'ahmed@razaelectronics.pk' },
      { id: 'c3', name: 'Bilal Hussain', business: 'Hussain Dental Clinic', city: 'Islamabad', email: 'bilal@hussaindental.pk' },
      { id: 'c4', name: 'Ayesha Khan', business: 'Khan Coaching Academy', city: 'Peshawar', email: 'ayesha@khanacademy.edu.pk' },
      { id: 'c5', name: 'Usman Tariq', business: 'Tariq Restaurant', city: 'Faisalabad', email: 'usman@tariqrestaurant.pk' },
      { id: 'c6', name: 'Mahnoor Fatima', business: 'Studio Mahnoor', city: 'Rawalpindi', email: 'hello@studiomahnoor.pk' },
    ],
    projects: [
      { id: 'p1', title: 'Boutique e-commerce store', clientId: 'c1', status: 'In Progress', deadline: daysFromNow(6), amount: 85000, progress: 70 },
      { id: 'p2', title: 'Clinic appointment website', clientId: 'c3', status: 'Review', deadline: daysFromNow(3), amount: 60000, progress: 90 },
      { id: 'p3', title: 'Restaurant menu & ordering page', clientId: 'c5', status: 'In Progress', deadline: daysFromNow(11), amount: 45000, progress: 45 },
      { id: 'p4', title: 'Electronics catalogue website', clientId: 'c2', status: 'In Progress', deadline: daysFromNow(9), amount: 70000, progress: 55 },
      { id: 'p5', title: 'Academy admissions landing page', clientId: 'c4', status: 'Completed', deadline: daysFromNow(-18), amount: 35000, progress: 100 },
      { id: 'p6', title: 'Photography portfolio website', clientId: 'c6', status: 'Completed', deadline: daysFromNow(-34), amount: 39000, progress: 100 },
    ],
    invoices: [
      { id: 'INV-101', clientId: 'c1', description: 'Boutique store — milestone 2', amount: 55000, dueDate: daysFromNow(-4), status: 'Pending' },
      { id: 'INV-102', clientId: 'c3', description: 'Clinic website — final payment', amount: 30000, dueDate: daysFromNow(5), status: 'Pending' },
      { id: 'INV-103', clientId: 'c5', description: 'Menu page — advance', amount: 20000, dueDate: daysFromNow(8), status: 'Pending' },
      { id: 'INV-104', clientId: 'c4', description: 'Admissions landing page', amount: 35000, dueDate: daysFromNow(-20), status: 'Paid', paidAt: daysFromNow(-16) },
      { id: 'INV-105', clientId: 'c6', description: 'Portfolio website', amount: 39000, dueDate: daysFromNow(-38), status: 'Paid', paidAt: daysFromNow(-33) },
      { id: 'INV-106', clientId: 'c2', description: 'Catalogue design phase', amount: 48000, dueDate: daysFromNow(-68), status: 'Paid', paidAt: daysFromNow(-64) },
      { id: 'INV-107', clientId: 'c1', description: 'Boutique store — milestone 1', amount: 62000, dueDate: daysFromNow(-102), status: 'Paid', paidAt: daysFromNow(-97) },
      { id: 'INV-108', clientId: 'c3', description: 'Clinic branding & site setup', amount: 39000, dueDate: daysFromNow(-136), status: 'Paid', paidAt: daysFromNow(-131) },
    ],
  };
}
