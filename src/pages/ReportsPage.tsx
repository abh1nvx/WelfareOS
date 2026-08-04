import PageHeader from '../components/layout/PageHeader';

export default function ReportsPage() {
  return (
    <div>
      <PageHeader title="Reports" description="View financial summaries and trends for the association." />
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-slate-600">Reports placeholder.</p>
      </div>
    </div>
  );
}
