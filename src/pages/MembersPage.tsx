import PageHeader from '../components/layout/PageHeader';

export default function MembersPage() {
  return (
    <div>
      <PageHeader title="Members" description="Manage resident member records and contribution details." />
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-slate-600">Members list placeholder.</p>
      </div>
    </div>
  );
}
