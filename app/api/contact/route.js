import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Contact from '@/models/Contact';
import { validateContact } from '@/lib/validators';

export async function POST(request) {
  try {
    const body = await request.json();
    const { valid, errors } = validateContact(body);

    if (!valid) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    await connectDB();
    const contact = await Contact.create({
      fullName: body.fullName.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone.trim(),
      subject: body.subject.trim(),
      message: body.message.trim(),
    });

    return NextResponse.json(
      { success: true, message: 'Message sent successfully', data: { id: contact._id } },
      { status: 201 },
    );
  } catch (error) {
    console.error('POST /api/contact:', error);
    return NextResponse.json({ success: false, message: 'Failed to save message' }, { status: 500 });
  }
}
