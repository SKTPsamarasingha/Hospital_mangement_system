import { jwtVerify } from 'jose';

const COOKIE_NAME = 'admin_token';

function getSecret() {
  return new TextEncoder().encode(process.env.JWT_SECRET || 'hms-dev-secret-change-in-production');
}

/** Verify JWT in Edge middleware (jsonwebtoken is Node-only) */
export async function verifyTokenEdge(token) {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload;
  } catch {
    return null;
  }
}

export { COOKIE_NAME };
