import { Trend } from '@/types';

// Helper function to generate random growth rate
const randomGrowth = (min: number, max: number) => Math.random() * (max - min) + min;

// Helper function to generate usage count
const randomUsage = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Helper to generate dates
const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
};

// Realistic TikTok trend names and data
const mockTrendsData: Omit<Trend, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: '#CleanTok',
    type: 'hashtag',
    growthRate: 234.5, // Early warning!
    usageCount: 12500000,
    trendingScore: 95,
    description: 'Cleaning and organizing videos taking over the feed',
    exampleVideo: 'https://www.tiktok.com/@cleanhacks/video/123456789',
    topCreators: ['@cleanhacks', '@organizedhome', '@cleantokqueen'],
    isEarlyWarning: true,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(12500000 * Math.pow(0.8, 14 - i) * randomGrowth(0.8, 1.2)),
      growthRate: randomGrowth(10, 50)
    }))
  },
  {
    name: 'Gym Phonk - Remix',
    type: 'audio',
    growthRate: 189.2, // Early warning!
    usageCount: 8900000,
    trendingScore: 92,
    description: 'Intense phonk music for workout edits',
    exampleVideo: 'https://www.tiktok.com/@fitnessking/video/987654321',
    topCreators: ['@fitnessking', '@gymrat', '@workoutwarrior'],
    isEarlyWarning: true,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(8900000 * Math.pow(0.75, 14 - i) * randomGrowth(0.8, 1.2)),
      growthRate: randomGrowth(10, 50)
    }))
  },
  {
    name: '#ArmChallenge',
    type: 'challenge',
    growthRate: 156.8, // Early warning!
    usageCount: 5600000,
    trendingScore: 88,
    description: 'Show off your arm gains transformation',
    exampleVideo: 'https://www.tiktok.com/@challengequeen/video/111111111',
    topCreators: ['@challengequeen', '@fitfam', '@gymbros'],
    isEarlyWarning: true,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(5600000 * Math.pow(0.7, 14 - i) * randomGrowth(0.8, 1.2)),
      growthRate: randomGrowth(10, 50)
    }))
  },
  {
    name: '#BookTokAesthetic',
    type: 'hashtag',
    growthRate: 98.4, // Growing but not viral yet
    usageCount: 3200000,
    trendingScore: 79,
    description: 'Aesthetic bookshelf and reading content',
    exampleVideo: 'https://www.tiktok.com/@bookworm/video/222222222',
    topCreators: ['@bookworm', '@readingcorner', '@libraryaesthetic'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(3200000 * Math.pow(0.85, 14 - i) * randomGrowth(0.9, 1.1)),
      growthRate: randomGrowth(5, 30)
    }))
  },
  {
    name: 'Perfect Night - Stray Kids',
    type: 'audio',
    growthRate: 76.3,
    usageCount: 4500000,
    trendingScore: 82,
    description: 'K-pop track for aesthetic transitions',
    exampleVideo: 'https://www.tiktok.com/@kpopdancer/video/333333333',
    topCreators: ['@kpopdancer', '@dancecover', '@kpopfanatic'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(4500000 * Math.pow(0.82, 14 - i) * randomGrowth(0.9, 1.1)),
      growthRate: randomGrowth(5, 25)
    }))
  },
  {
    name: '#GRWM Morning',
    type: 'hashtag',
    growthRate: 65.2,
    usageCount: 7800000,
    trendingScore: 85,
    description: 'Get Ready With Me morning routines',
    exampleVideo: 'https://www.tiktok.com/@beautyguru/video/444444444',
    topCreators: ['@beautyguru', '@morningroutine', '@glamlife'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(7800000 * Math.pow(0.88, 14 - i) * randomGrowth(0.9, 1.1)),
      growthRate: randomGrowth(5, 20)
    }))
  },
  {
    name: '#POVStorytime',
    type: 'hashtag',
    growthRate: 54.7,
    usageCount: 9200000,
    trendingScore: 81,
    description: 'Storytelling from different perspectives',
    exampleVideo: 'https://www.tiktok.com/@storyteller/video/555555555',
    topCreators: ['@storyteller', '@dramaqueen', '@narrator'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(9200000 * Math.pow(0.9, 14 - i) * randomGrowth(0.95, 1.05)),
      growthRate: randomGrowth(3, 15)
    }))
  },
  {
    name: '#CodingLife',
    type: 'hashtag',
    growthRate: 43.1,
    usageCount: 2100000,
    trendingScore: 68,
    description: 'Developer lifestyle and coding content',
    exampleVideo: 'https://www.tiktok.com/@devlife/video/666666666',
    topCreators: ['@devlife', '@codelearner', '@programmerhumor'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(2100000 * Math.pow(0.92, 14 - i) * randomGrowth(0.95, 1.05)),
      growthRate: randomGrowth(2, 12)
    }))
  },
  {
    name: 'Viral Shopping Dance',
    type: 'audio',
    growthRate: 38.9,
    usageCount: 6700000,
    trendingScore: 75,
    description: 'Shopping montage dance challenge',
    exampleVideo: 'https://www.tiktok.com/@shopaholic/video/777777777',
    topCreators: ['@shopaholic', '@fashionfinds', '@haulqueen'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(6700000 * Math.pow(0.9, 14 - i) * randomGrowth(0.95, 1.05)),
      growthRate: randomGrowth(2, 10)
    }))
  },
  {
    name: '#PetFails',
    type: 'hashtag',
    growthRate: 28.5,
    usageCount: 15400000,
    trendingScore: 72,
    description: 'Funny pet moments and fails',
    exampleVideo: 'https://www.tiktok.com/@petlover/video/888888888',
    topCreators: ['@petlover', '@animalcomedy', '@puppyfails'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(15400000 * Math.pow(0.93, 14 - i) * randomGrowth(0.95, 1.05)),
      growthRate: randomGrowth(1, 8)
    }))
  },
  {
    name: '#SmoothieChallenge',
    type: 'challenge',
    growthRate: 23.4,
    usageCount: 3400000,
    trendingScore: 65,
    description: '30-day smoothie challenge',
    exampleVideo: 'https://www.tiktok.com/@healthyeats/video/999999999',
    topCreators: ['@healthyeats', '@smoothieking', '@detoxlife'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(3400000 * Math.pow(0.94, 14 - i) * randomGrowth(0.95, 1.05)),
      growthRate: randomGrowth(1, 6)
    }))
  },
  {
    name: 'Lo-Fi Study Beats',
    type: 'audio',
    growthRate: 18.7,
    usageCount: 8900000,
    trendingScore: 69,
    description: 'Background music for study content',
    exampleVideo: 'https://www.tiktok.com/@studygram/video/101010101',
    topCreators: ['@studygram', '@lofigirl', '@focusmusic'],
    isEarlyWarning: false,
    historicalData: Array.from({ length: 14 }, (_, i) => ({
      date: daysAgo(14 - i),
      usageCount: Math.floor(8900000 * Math.pow(0.95, 14 - i) * randomGrowth(0.95, 1.05)),
      growthRate: randomGrowth(1, 5)
    }))
  }
];

export function generateMockTrends(): Trend[] {
  const now = new Date().toISOString();

  return mockTrendsData.map((trend, index) => ({
    ...trend,
    id: `trend-${index + 1}`,
    createdAt: now,
    updatedAt: now
  }));
}

export function generateTrend(id: string): Trend | null {
  const trends = generateMockTrends();
  return trends.find(t => t.id === id) || null;
}
