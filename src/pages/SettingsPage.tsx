import PageHeader from '../components/layout/PageHeader';

export default function SettingsPage() {
  return (
    <div>
      <PageHeader title="Settings" description="Configure the application preferences and account details." />
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-slate-600">Settings placeholder.</p>
      </div>
    </div>
  );
}
