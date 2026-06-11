import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import Service from '@/models/Service';

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: 'Invalid service ID' }, { status: 400 });
    }

    const body = await request.json();
    await connectDB();

    const service = await Service.findByIdAndUpdate(
      id,
      {
        title: body.title?.trim(),
        description: body.description?.trim(),
        icon: body.icon?.trim(),
      },
      { new: true, runValidators: true },
    );

    if (!service) {
      return NextResponse.json({ success: false, message: 'Service not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: service });
  } catch (error) {
    console.error('PUT /api/services/[id]:', error);
    return NextResponse.json({ success: false, message: 'Failed to update service' }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: 'Invalid service ID' }, { status: 400 });
    }

    await connectDB();
    const deleted = await Service.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ success: false, message: 'Service not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Service deleted' });
  } catch (error) {
    console.error('DELETE /api/services/[id]:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete service' }, { status: 500 });
  }
}
