import PageHeader from '../components/layout/PageHeader';

export default function DashboardPage() {
  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of the association finances and current status." />
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Monthly Collection</p>
          <p className="mt-2 text-3xl font-semibold">₹0</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Pending Payments</p>
          <p className="mt-2 text-3xl font-semibold">0</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Expenses</p>
          <p className="mt-2 text-3xl font-semibold">₹0</p>
        </div>
      </div>
    </div>
  );
}
