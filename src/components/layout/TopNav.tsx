import { Menu } from 'lucide-react';

type TopNavProps = {
  onMenuClick: () => void;
};

export default function TopNav({ onMenuClick }: TopNavProps) {
  return (
    <header className="border-b border-slate-200 bg-white/80 px-4 py-4 backdrop-blur xl:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <p className="text-sm font-medium text-slate-500">Good morning</p>
            <h1 className="text-xl font-semibold text-slate-900">RWA Finance Manager</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 md:block">
            125 active members
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 font-semibold text-white">
            SS
          </div>
        </div>
      </div>
    </header>
  );
}
