import { NextResponse } from 'next/server';
import { TrendService } from '@/lib/trendService';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '20');

    const trends = await TrendService.getAllTrends(limit);

    return NextResponse.json({
      success: true,
      data: trends,
      count: trends.length
    });
  } catch (error) {
    console.error('Error fetching trends:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch trends' },
      { status: 500 }
    );
  }
}
