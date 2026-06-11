import Link from 'next/link';
import AdminLoginForm from '@/components/admin/AdminLoginForm';

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4">
      <AdminLoginForm />
      <Link href="/" className="mt-6 text-sm text-slate-500 hover:text-primary-600">
        ← Back to website
      </Link>
    </div>
  );
}
