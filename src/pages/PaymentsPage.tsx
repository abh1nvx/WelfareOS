import PageHeader from '../components/layout/PageHeader';

export default function PaymentsPage() {
  return (
    <div>
      <PageHeader title="Payments" description="Track monthly dues, receipts, and payment status." />
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-slate-600">Payments placeholder.</p>
      </div>
    </div>
  );
}
