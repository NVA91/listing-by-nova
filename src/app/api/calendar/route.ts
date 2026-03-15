import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const notes = await db.calendarNote.findMany({ orderBy: { date: 'asc' } });
  return NextResponse.json(notes);
}

export async function POST(request: NextRequest) {
  const { title, date } = await request.json();
  const note = await db.calendarNote.create({
    data: { title, date: new Date(date) }
  });
  return NextResponse.json(note, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  await db.calendarNote.delete({ where: { id: searchParams.get('id')! } });
  return NextResponse.json({ success: true });
}
