import { NextResponse } from 'next/server';
import { TrendService } from '@/lib/trendService';

export async function GET(request: Request) {
  try {
    const csv = await TrendService.exportTrends();

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="tiktok-trends.csv"'
      }
    });
  } catch (error) {
    console.error('Error exporting trends:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to export trends' },
      { status: 500 }
    );
  }
}
