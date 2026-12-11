import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/app/lib/db';
import { getAuthUser } from '@/app/lib/auth';
import Task from '@/app/models/Task';

type Ctx = { params: Promise<{ id: string }> };

// PUT /api/tasks/:id
export async function PUT(req: NextRequest, { params }: Ctx) {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ message: 'Invalid task id' }, { status: 400 });
    }

    await connectDB();
    const body = await req.json();

    // Only allow these fields to be updated
    const update: Record<string, unknown> = {};
    if (body.title !== undefined) update.title = body.title;
    if (body.description !== undefined) update.description = body.description;
    if (body.status !== undefined) update.status = body.status;

    const task = await Task.findOneAndUpdate(
      { _id: id, user: user._id },
      update,
      { new: true, runValidators: true }
    );

    if (!task) return NextResponse.json({ message: 'Task not found' }, { status: 404 });
    return NextResponse.json(task);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ message }, { status: 400 });
  }
}

// DELETE /api/tasks/:id
export async function DELETE(req: NextRequest, { params }: Ctx) {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

  try {
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ message: 'Invalid task id' }, { status: 400 });
    }

    await connectDB();
    const task = await Task.findOneAndDelete({ _id: id, user: user._id });

    if (!task) return NextResponse.json({ message: 'Task not found' }, { status: 404 });
    return NextResponse.json({ message: 'Task deleted' });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ message }, { status: 400 });
  }
}