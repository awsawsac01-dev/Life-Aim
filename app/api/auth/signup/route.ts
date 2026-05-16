import { NextRequest, NextResponse } from 'next/server';
import { mockUsers } from './mock';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password, name, role } = body;

    // Validation
    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Try real backend first
    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        return NextResponse.json(data, { status: response.status });
      }

      // Create response with token cookie
      const res = NextResponse.json(data, { status: 201 });
      
      if (data.token) {
        res.cookies.set('token', data.token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 7 * 24 * 60 * 60,
        });
      }

      return res;
    } catch (backendError) {
      // Fallback to mock data for testing
      const mockUser = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        createdAt: new Date().toISOString(),
      };

      const mockToken = 'mock_jwt_token_' + Math.random().toString(36).substr(2, 9);

      const res = NextResponse.json(
        { success: true, user: mockUser, token: mockToken },
        { status: 201 }
      );

      res.cookies.set('token', mockToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60,
      });

      return res;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Signup failed';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
