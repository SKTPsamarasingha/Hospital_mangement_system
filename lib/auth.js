import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'hms-dev-secret-change-in-production';
const COOKIE_NAME = 'admin_token';
const TOKEN_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export function getTokenFromRequest(request) {
  const cookieHeader = request.cookies.get(COOKIE_NAME);
  if (cookieHeader?.value) {
    return cookieHeader.value;
  }
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  return null;
}

export function requireAdmin(request) {
  const token = getTokenFromRequest(request);
  if (!token) {
    return { ok: false, status: 401, message: 'Unauthorized' };
  }
  const decoded = verifyToken(token);
  if (!decoded) {
    return { ok: false, status: 401, message: 'Invalid or expired token' };
  }
  return { ok: true, admin: decoded };
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: TOKEN_MAX_AGE,
};

export { COOKIE_NAME, JWT_SECRET, TOKEN_MAX_AGE };
