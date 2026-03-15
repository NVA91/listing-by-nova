import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const lists = await db.shoppingList.findMany({
    include: { items: true },
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(lists);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  if (body.type === 'item') {
    const item = await db.shoppingItem.create({
      data: { name: body.name, url: body.url, shoppingListId: body.listId }
    });
    return NextResponse.json(item, { status: 201 });
  }
  const list = await db.shoppingList.create({ data: { name: body.name } });
  return NextResponse.json(list, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const { id, type, ...data } = await request.json();
  if (type === 'item') {
    const item = await db.shoppingItem.update({ where: { id }, data });
    return NextResponse.json(item);
  }
  const list = await db.shoppingList.update({ where: { id }, data });
  return NextResponse.json(list);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id')!;
  const type = searchParams.get('type');
  if (type === 'item') {
    await db.shoppingItem.delete({ where: { id } });
  } else {
    await db.shoppingList.delete({ where: { id } });
  }
  return NextResponse.json({ success: true });
}
