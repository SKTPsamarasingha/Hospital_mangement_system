import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Doctor from '@/models/Doctor';

export async function GET() {
  try {
    await connectDB();
    const doctors = await Doctor.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: doctors });
  } catch (error) {
    console.error('GET /api/doctors:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch doctors' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, specialization, experience, image, description } = body;

    if (!name?.trim() || !specialization?.trim() || experience == null || !description?.trim()) {
      return NextResponse.json({ success: false, message: 'All required fields must be provided' }, { status: 400 });
    }

    await connectDB();
    const doctor = await Doctor.create({
      name: name.trim(),
      specialization: specialization.trim(),
      experience: Number(experience),
      image: image?.trim() || '',
      description: description.trim(),
    });

    return NextResponse.json({ success: true, data: doctor }, { status: 201 });
  } catch (error) {
    console.error('POST /api/doctors:', error);
    return NextResponse.json({ success: false, message: 'Failed to create doctor' }, { status: 500 });
  }
}
