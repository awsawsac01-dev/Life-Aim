import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Try real backend first
    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/auth/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        return NextResponse.json(data, { status: response.status });
      }

      return NextResponse.json(data);
    } catch (backendError) {
      // Fallback to mock user for testing
      const mockUser = {
        id: '1',
        email: 'client@example.com',
        name: 'John Doe',
        role: 'client',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=client',
        createdAt: new Date().toISOString(),
      };

      return NextResponse.json(mockUser);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to get user';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
