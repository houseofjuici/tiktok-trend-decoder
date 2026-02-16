import { NextResponse } from 'next/server';
import { TrendService } from '@/lib/trendService';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const trend = await TrendService.getTrendById(id);

    if (!trend) {
      return NextResponse.json(
        { success: false, error: 'Trend not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: trend
    });
  } catch (error) {
    console.error('Error fetching trend:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch trend' },
      { status: 500 }
    );
  }
}
