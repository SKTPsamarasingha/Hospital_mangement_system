import DashboardStats from '@/components/admin/DashboardStats';

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">Overview of hospital management data</p>
      <div className="mt-8">
        <DashboardStats />
      </div>
    </div>
  );
}
