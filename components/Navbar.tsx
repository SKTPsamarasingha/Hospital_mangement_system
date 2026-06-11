import Link from 'next/link';
import { cookies } from 'next/headers';
import Button from './ui/Button';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const cookieStore = cookies();
  const token = cookieStore.get('admin_token');

  return (
    <header className="border-b bg-white/80 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="rounded bg-primary-600 px-2 py-1 text-sm font-bold text-white">
            CityCare
          </span>
          <span className="text-sm text-slate-500">Hospital</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-3 text-sm font-medium text-slate-700 md:gap-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-primary-600">
              {link.label}
            </Link>
          ))}
          {token ? (
            <Link href="/admin/dashboard">
              <Button variant="outline" size="sm">
                Admin
              </Button>
            </Link>
          ) : (
            <Link href="/admin/login">
              <Button variant="primary" size="sm">
                Admin Login
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

