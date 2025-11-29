import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const doctors = await db.doctor.findMany({
      where: { isActive: true },
      include: {
        serviceDoctors: {
          include: {
            service: true
          }
        }
      },
      orderBy: { name: 'asc' }
    });

    return NextResponse.json(doctors);
  } catch (error) {
    console.error('Error fetching doctors:', error);
    return NextResponse.json(
      { error: 'Failed to fetch doctors' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, specialty, bio, image, experience, education } = body;

    const doctor = await db.doctor.create({
      data: {
        name,
        specialty,
        bio,
        image,
        experience,
        education
      }
    });

    return NextResponse.json(doctor, { status: 201 });
  } catch (error) {
    console.error('Error creating doctor:', error);
    return NextResponse.json(
      { error: 'Failed to create doctor' },
      { status: 500 }
    );
  }
}