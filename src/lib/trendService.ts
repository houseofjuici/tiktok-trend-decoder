import { getDB } from './db';
import { Trend, TrendDetails } from '@/types';
import { generateMockTrends, generateTrend } from './mockData';

export class TrendService {
  /**
   * Seed database with mock trend data
   * NOTE: Using mock data because TikTok Creative Center API requires authentication
   * and is not publicly accessible for MVP development.
   *
   * For V2, integrate TikTok Creative Center API:
   * - Apply for API access at https://ads.tiktok.com/business/creativecenter
   * - Requires TikTok For Business account
   * - Rate limited and subject to platform policy changes
   */
  static async seedDatabase() {
    const db = getDB();
    const trends = generateMockTrends();

    const insert = db.prepare(`
      INSERT OR REPLACE INTO trends (
        id, name, type, growth_rate, usage_count, trending_score,
        created_at, updated_at, description, example_video, top_creators, is_early_warning
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertHistorical = db.prepare(`
      INSERT OR REPLACE INTO historical_data (trend_id, date, usage_count, growth_rate)
      VALUES (?, ?, ?, ?)
    `);

    const insertMany = db.transaction((trends: Trend[]) => {
      for (const trend of trends) {
        insert.run(
          trend.id,
          trend.name,
          trend.type,
          trend.growthRate,
          trend.usageCount,
          trend.trendingScore,
          trend.createdAt,
          trend.updatedAt,
          trend.description || null,
          trend.exampleVideo || null,
          JSON.stringify(trend.topCreators || []),
          trend.isEarlyWarning ? 1 : 0
        );

        // Insert historical data
        if (trend.historicalData) {
          for (const point of trend.historicalData) {
            insertHistorical.run(trend.id, point.date, point.usageCount, point.growthRate);
          }
        }
      }
    });

    insertMany(trends);
    console.log(`Seeded database with ${trends.length} trends`);
  }

  static async getAllTrends(limit = 20): Promise<Trend[]> {
    const db = getDB();
    const rows = db.prepare(`
      SELECT * FROM trends
      ORDER BY trending_score DESC, growth_rate DESC
      LIMIT ?
    `).all(limit) as any[];

    return rows.map(row => this.mapRowToTrend(row));
  }

  static async getTrendById(id: string): Promise<TrendDetails | null> {
    const db = getDB();
    const row = db.prepare('SELECT * FROM trends WHERE id = ?').get(id) as any;

    if (!row) return null;

    const trend = this.mapRowToTrend(row);

    // Get historical data
    const historicalRows = db.prepare(`
      SELECT date, usage_count, growth_rate
      FROM historical_data
      WHERE trend_id = ?
      ORDER BY date ASC
    `).all(id) as any[];

    return {
      ...trend,
      historicalData: historicalRows.map(r => ({
        date: r.date,
        usageCount: r.usage_count,
        growthRate: r.growth_rate
      }))
    };
  }

  static async searchTrends(query: string, filters?: { type?: string; minGrowthRate?: number }): Promise<Trend[]> {
    const db = getDB();
    let sql = 'SELECT * FROM trends WHERE name LIKE ?';
    const params: any[] = [`%${query}%`];

    if (filters?.type) {
      sql += ' AND type = ?';
      params.push(filters.type);
    }

    if (filters?.minGrowthRate !== undefined) {
      sql += ' AND growth_rate >= ?';
      params.push(filters.minGrowthRate);
    }

    sql += ' ORDER BY trending_score DESC LIMIT 20';

    const rows = db.prepare(sql).all(...params) as any[];
    return rows.map(row => this.mapRowToTrend(row));
  }

  static async getEarlyWarningTrends(): Promise<Trend[]> {
    const db = getDB();
    const rows = db.prepare(`
      SELECT * FROM trends
      WHERE is_early_warning = 1
      ORDER BY growth_rate DESC
    `).all() as any[];

    return rows.map(row => this.mapRowToTrend(row));
  }

  static async exportTrends(): Promise<string> {
    const trends = await this.getAllTrends(100);

    const headers = [
      'Name',
      'Type',
      'Growth Rate (%)',
      'Usage Count',
      'Trending Score',
      'Early Warning',
      'Top Creators',
      'Description'
    ];

    const rows = trends.map(trend => [
      trend.name,
      trend.type,
      trend.growthRate.toFixed(1),
      trend.usageCount.toLocaleString(),
      trend.trendingScore,
      trend.isEarlyWarning ? 'YES' : 'NO',
      (trend.topCreators || []).join(', '),
      trend.description || ''
    ]);

    // Convert to CSV
    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    return csv;
  }

  private static mapRowToTrend(row: any): Trend {
    return {
      id: row.id,
      name: row.name,
      type: row.type,
      growthRate: row.growth_rate,
      usageCount: row.usage_count,
      trendingScore: row.trending_score,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      description: row.description,
      exampleVideo: row.example_video,
      topCreators: row.top_creators ? JSON.parse(row.top_creators) : [],
      isEarlyWarning: row.is_early_warning === 1
    };
  }
}
