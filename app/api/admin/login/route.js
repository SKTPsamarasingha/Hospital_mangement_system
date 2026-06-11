import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import Admin from '@/models/Admin';
import { signToken, cookieOptions, COOKIE_NAME } from '@/lib/auth';
import { validateLogin } from '@/lib/validators';

export async function POST(request) {
  try {
    const body = await request.json();
    const { valid, errors } = validateLogin(body);

    if (!valid) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    await connectDB();
    const admin = await Admin.findOne({ email: body.email.trim().toLowerCase() });

    if (!admin) {
      return NextResponse.json({ success: false, message: 'Invalid email or password' }, { status: 401 });
    }

    const passwordMatch = await bcrypt.compare(body.password, admin.password);
    if (!passwordMatch) {
      return NextResponse.json({ success: false, message: 'Invalid email or password' }, { status: 401 });
    }

    const token = signToken({ id: admin._id.toString(), email: admin.email });
    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      admin: { email: admin.email },
    });

    response.cookies.set(COOKIE_NAME, token, cookieOptions);
    return response;
  } catch (error) {
    console.error('POST /api/admin/login:', error);
    return NextResponse.json({ success: false, message: 'Login failed' }, { status: 500 });
  }
}
