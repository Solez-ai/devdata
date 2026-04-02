import { NextResponse } from 'next/server';

export async function GET() {
  // Simulate fetching initial data from a database or external service
  const initialData = {
    user: {
      id: 1,
      name: 'Guest User',
      isAuthenticated: false,
    },
    settings: {
      theme: 'light',
      notificationsEnabled: true,
    },
    features: ['dashboard', 'profile', 'settings'],
  };

  return NextResponse.json({
    success: true,
    data: initialData,
  });
}
