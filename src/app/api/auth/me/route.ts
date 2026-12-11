import { NextRequest, NextResponse } from 'next/server';
import { getAuthUser } from '@/app/lib/auth';

export async function GET(req: NextRequest) {
  const user = await getAuthUser(req);
  if (!user) return NextResponse.json({ message: 'Not authorized' }, { status: 401 });

  return NextResponse.json({ id: user._id, name: user.name, email: user.email });
}