import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Contact from '@/models/Contact';
import Doctor from '@/models/Doctor';
import Service from '@/models/Service';

export async function GET() {
  try {
    await connectDB();
    const [messages, doctors, services] = await Promise.all([
      Contact.countDocuments(),
      Doctor.countDocuments(),
      Service.countDocuments(),
    ]);

    return NextResponse.json({
      success: true,
      data: { messages, doctors, services },
    });
  } catch (error) {
    console.error('GET /api/admin/stats:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch stats' }, { status: 500 });
  }
}
