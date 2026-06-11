import AdminDoctorsManager from '@/components/admin/AdminDoctorsManager';

export default function AdminDoctorsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Manage Doctors</h1>
      <p className="mt-1 text-sm text-slate-500">Add, edit, or remove doctors</p>
      <div className="mt-8">
        <AdminDoctorsManager />
      </div>
    </div>
  );
}
