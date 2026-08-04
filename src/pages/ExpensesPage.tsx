import PageHeader from '../components/layout/PageHeader';

export default function ExpensesPage() {
  return (
    <div>
      <PageHeader title="Expenses" description="Record and review association expenses." />
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-slate-600">Expenses placeholder.</p>
      </div>
    </div>
  );
}
