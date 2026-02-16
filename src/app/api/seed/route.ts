import { NextResponse } from 'next/server';
import { TrendService } from '@/lib/trendService';
import { initializeDB } from '@/lib/db';

export async function POST(request: Request) {
  try {
    // Initialize database
    initializeDB();

    // Seed with mock data
    await TrendService.seedDatabase();

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully'
    });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to seed database' },
      { status: 500 }
    );
  }
}
