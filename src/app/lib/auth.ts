import jwt, { SignOptions } from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from './db';
import User from '@/app/models/User';

const COOKIE_NAME = 'token';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days, keep in sync with JWT_EXPIRES_IN

export const signToken = (id: string): string =>
  jwt.sign({ id }, process.env.JWT_SECRET as string, {
    expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as SignOptions['expiresIn'],
  });

// Put the JWT into an httpOnly cookie on the response
export function setAuthCookie(res: NextResponse, token: string) {
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,                                   // JS cannot read it
    secure: process.env.NODE_ENV === 'production',    // HTTPS only in production
    sameSite: 'lax',                                  // basic CSRF protection
    path: '/',
    maxAge: MAX_AGE,
  });
}

export function clearAuthCookie(res: NextResponse) {
  res.cookies.set(COOKIE_NAME, '', { httpOnly: true, path: '/', maxAge: 0 });
}

// Returns the logged-in user, or null
export async function getAuthUser(req: NextRequest) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string };
    await connectDB();
    return await User.findById(decoded.id).select('-password');
  } catch {
    return null;
  }
}