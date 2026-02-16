export interface Trend {
  id: string;
  name: string;
  type: 'hashtag' | 'audio' | 'challenge';
  growthRate: number; // percentage growth week-over-week
  usageCount: number; // total videos using this trend
  trendingScore: number; // 0-100 composite score
  createdAt: string;
  updatedAt: string;
  description?: string;
  exampleVideo?: string; // TikTok video URL
  topCreators?: string[]; // Creator usernames
  isEarlyWarning?: boolean; // Flag if growth > 50%
  historicalData?: HistoricalDataPoint[];
}

export interface HistoricalDataPoint {
  date: string;
  usageCount: number;
  growthRate: number;
}

export interface SearchFilters {
  query: string;
  type?: 'hashtag' | 'audio' | 'challenge';
  minGrowthRate?: number;
}

export interface TrendDetails extends Trend {
  relatedTrends?: Trend[];
  demographics?: {
    ageGroups: Record<string, number>;
    topRegions: string[];
  };
}

// Additional types for new features
export interface CachedData<T> {
  data: T;
  timestamp: number;
}
