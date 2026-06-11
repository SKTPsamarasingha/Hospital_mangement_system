import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import Doctor from '@/models/Doctor';

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: 'Invalid doctor ID' }, { status: 400 });
    }

    const body = await request.json();
    await connectDB();

    const doctor = await Doctor.findByIdAndUpdate(
      id,
      {
        name: body.name?.trim(),
        specialization: body.specialization?.trim(),
        experience: body.experience != null ? Number(body.experience) : undefined,
        image: body.image?.trim(),
        description: body.description?.trim(),
      },
      { new: true, runValidators: true },
    );

    if (!doctor) {
      return NextResponse.json({ success: false, message: 'Doctor not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: doctor });
  } catch (error) {
    console.error('PUT /api/doctors/[id]:', error);
    return NextResponse.json({ success: false, message: 'Failed to update doctor' }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: 'Invalid doctor ID' }, { status: 400 });
    }

    await connectDB();
    const deleted = await Doctor.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ success: false, message: 'Doctor not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Doctor deleted' });
  } catch (error) {
    console.error('DELETE /api/doctors/[id]:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete doctor' }, { status: 500 });
  }
}
