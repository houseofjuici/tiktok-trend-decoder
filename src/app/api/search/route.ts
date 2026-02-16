import { NextResponse } from 'next/server';
import { TrendService } from '@/lib/trendService';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const type = searchParams.get('type') || undefined;
    const minGrowthRate = searchParams.get('minGrowthRate')
      ? parseFloat(searchParams.get('minGrowthRate')!)
      : undefined;

    if (!query) {
      return NextResponse.json(
        { success: false, error: 'Query parameter "q" is required' },
        { status: 400 }
      );
    }

    const trends = await TrendService.searchTrends(query, { type, minGrowthRate });

    return NextResponse.json({
      success: true,
      data: trends,
      count: trends.length
    });
  } catch (error) {
    console.error('Error searching trends:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to search trends' },
      { status: 500 }
    );
  }
}
