import { NextResponse } from 'next/server';
import { verifyTokenEdge, COOKIE_NAME } from './lib/middleware-auth';

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const isAuthenticated = token ? !!(await verifyTokenEdge(token)) : false;

  // Protect admin pages except login
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    if (!isAuthenticated) {
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect logged-in users away from login page
  if (pathname === '/admin/login' && isAuthenticated) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  // Protect admin API routes (login is separate at /api/admin/login)
  if (pathname.startsWith('/api/admin') && pathname !== '/api/admin/login') {
    if (!isAuthenticated) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
  }

  // Protect write operations on doctors and services (GET remains public)
  const isWriteMethod = ['POST', 'PUT', 'DELETE', 'PATCH'].includes(request.method);
  if (isWriteMethod && (pathname.startsWith('/api/doctors') || pathname.startsWith('/api/services'))) {
    if (!isAuthenticated) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*', '/api/doctors/:path*', '/api/services/:path*'],
};
