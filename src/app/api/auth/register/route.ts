import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/db';
import { signToken, setAuthCookie }  from '@/app/lib/auth';
import User from '@/app/models/User';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: 'All fields are required' }, { status: 400 });
    }

    if (await User.findOne({ email: email.toLowerCase() })) {
      return NextResponse.json({ message: 'Email already registered' }, { status: 400 });
    }

    const user = await User.create({ name, email, password });
    const token = signToken(user._id.toString());
   const res = NextResponse.json(
      { user: { id: user._id, name: user.name, email: user.email } },
      { status: 201 }
    );
    setAuthCookie(res, token);
    return res;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ message }, { status: 500 });
  }
}