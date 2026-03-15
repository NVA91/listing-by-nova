import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const todos = await db.todoItem.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(todos);
}

export async function POST(request: NextRequest) {
  const { title, priority, isImportant, dueDate } = await request.json();
  const todo = await db.todoItem.create({
    data: { title, priority: priority || 'NORMAL', isImportant: isImportant || false, dueDate: dueDate ? new Date(dueDate) : null }
  });
  return NextResponse.json(todo, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const { id, ...data } = await request.json();
  const todo = await db.todoItem.update({ where: { id }, data });
  return NextResponse.json(todo);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  await db.todoItem.delete({ where: { id: searchParams.get('id')! } });
  return NextResponse.json({ success: true });
}
