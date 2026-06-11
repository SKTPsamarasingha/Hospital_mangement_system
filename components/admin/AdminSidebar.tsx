'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import clsx from 'clsx';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';

const links = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/messages', label: 'Messages' },
  { href: '/admin/doctors', label: 'Doctors' },
  { href: '/admin/services', label: 'Services' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      toast.success('Logged out');
      router.push('/admin/login');
      router.refresh();
    } catch {
      toast.error('Logout failed');
    }
  }

  return (
    <aside className="flex w-64 flex-col border-r bg-white">
      <div className="border-b px-6 py-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Admin Panel</p>
        <p className="text-sm font-medium text-slate-800">CityCare Hospital</p>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              'block rounded-md px-3 py-2 text-sm font-medium transition',
              pathname === link.href
                ? 'bg-primary-50 text-primary-700'
                : 'text-slate-600 hover:bg-slate-100',
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="border-t p-4">
        <Button variant="outline" className="w-full" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </aside>
  );
}
