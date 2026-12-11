import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/db';
import { signToken, setAuthCookie }  from '@/app/lib/auth';
import User from '@/app/models/User';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    const user = await User.findOne({ email: String(email).toLowerCase() });
    if (!user || !(await user.comparePassword(password))) {
      return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

    const token = signToken(user._id.toString());
       const res = NextResponse.json({
      user: { id: user._id, name: user.name, email: user.email },
    });
    setAuthCookie(res, token);
    return res;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ message }, { status: 500 });
  }
}