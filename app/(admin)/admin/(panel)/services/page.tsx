import AdminServicesManager from '@/components/admin/AdminServicesManager';

export default function AdminServicesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Manage Services</h1>
      <p className="mt-1 text-sm text-slate-500">Add, edit, or remove medical services</p>
      <div className="mt-8">
        <AdminServicesManager />
      </div>
    </div>
  );
}
