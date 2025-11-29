import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import ZAI from 'z-ai-web-dev-sdk';
import { rateLimiters, sanitizeInput, validatePhoneNumber, validateEmail } from '@/lib/security';

export async function GET() {
  try {
    const appointments = await db.appointment.findMany({
      include: {
        patient: true,
        doctor: true,
        service: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json(
      { error: 'Failed to fetch appointments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientIP = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    if (!rateLimiters.appointment.isAllowed(clientIP)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    
    // Validate and sanitize input
    const {
      doctorId,
      serviceId,
      appointmentDate,
      startTime,
      endTime,
      notes,
      totalPrice,
      patientInfo
    } = body;

    // Validate required fields
    if (!doctorId || !serviceId || !appointmentDate || !startTime || !endTime || !patientInfo) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate patient information
    const sanitizedFirstName = sanitizeInput(patientInfo.firstName);
    const sanitizedLastName = sanitizeInput(patientInfo.lastName);
    const sanitizedPhone = sanitizeInput(patientInfo.phone);
    const sanitizedEmail = patientInfo.email ? sanitizeInput(patientInfo.email) : null;
    const sanitizedNotes = patientInfo.notes ? sanitizeInput(patientInfo.notes) : null;

    if (!sanitizedFirstName || !sanitizedLastName || !sanitizedPhone) {
      return NextResponse.json(
        { error: 'Invalid patient information' },
        { status: 400 }
      );
    }

    // Validate phone number
    if (!validatePhoneNumber(sanitizedPhone)) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      );
    }

    // Validate email if provided
    if (sanitizedEmail && !validateEmail(sanitizedEmail)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if the time slot is available
    const existingAppointment = await db.appointment.findFirst({
      where: {
        doctorId,
        appointmentDate: new Date(appointmentDate),
        startTime,
        status: {
          not: 'cancelled'
        }
      }
    });

    if (existingAppointment) {
      return NextResponse.json(
        { error: 'This time slot is already booked' },
        { status: 409 }
      );
    }

    // Create or find patient
    let patient = await db.patient.findFirst({
      where: { phone: sanitizedPhone }
    });

    if (!patient) {
      patient = await db.patient.create({
        data: {
          firstName: sanitizedFirstName,
          lastName: sanitizedLastName,
          phone: sanitizedPhone,
          email: sanitizedEmail,
          nationalId: patientInfo.nationalId ? sanitizeInput(patientInfo.nationalId) : null,
          notes: sanitizedNotes
        }
      });
    }

    // Create appointment
    const appointment = await db.appointment.create({
      data: {
        patientId: patient.id,
        doctorId,
        serviceId,
        appointmentDate: new Date(appointmentDate),
        startTime,
        endTime,
        notes: sanitizeInput(notes || ''),
        totalPrice
      },
      include: {
        patient: true,
        doctor: true,
        service: true
      }
    });

    // Send confirmation SMS/WhatsApp using ZAI
    try {
      const zai = await ZAI.create();
      
      // Send confirmation message
      const message = `نوبت شما با موفقیت ثبت شد.\n\n` +
        `پزشک: ${appointment.doctor.name}\n` +
        `خدمت: ${appointment.service.name}\n` +
        `تاریخ: ${appointment.appointmentDate.toLocaleDateString('fa-IR')}\n` +
        `ساعت: ${startTime}\n` +
        `آدرس: تهران، بلوار آفریقا\n\n` +
        `با تشکر از انتخاب شما`;

      // Here you would integrate with SMS/WhatsApp service
      console.log('Confirmation message:', message);
      
    } catch (notificationError) {
      console.error('Error sending notification:', notificationError);
      // Don't fail the appointment creation if notification fails
    }

    return NextResponse.json(appointment, { status: 201 });
  } catch (error) {
    console.error('Error creating appointment:', error);
    return NextResponse.json(
      { error: 'Failed to create appointment' },
      { status: 500 }
    );
  }
}