import { z } from 'zod'

/**
 * Zod validation schemas for TikTok Trend Decoder
 * Ensures type-safe input validation across all API endpoints
 */

// URL validation schema
export const tikTokUrlSchema = z.string().url().refine(
  (url) => {
    const patterns = [
      /tiktok\.com\/@[\w.-]+\/video\/\d+/,
      /tiktok\.com\/t\/[\w]+/,
      /vm\.tiktok\.com\/[\w]+/,
    ]
    return patterns.some((pattern) => pattern.test(url))
  },
  'Must be a valid TikTok URL'
)

// Trend analysis request schema
export const trendAnalysisSchema = z.object({
  url: tikTokUrlSchema,
  analysisDepth: z.enum(['basic', 'deep', 'timing-optimized']).default('deep'),
  includeAudio: z.boolean().default(true),
  includeHashtags: z.boolean().default(true),
  includeCaption: z.boolean().default(true),
})

// Batch analysis schema
export const batchAnalysisSchema = z.object({
  urls: z.array(tikTokUrlSchema).min(1).max(10),
  compareMetrics: z.boolean().default(false),
})

// Trend search schema
export const trendSearchSchema = z.object({
  query: z.string().min(1).max(100),
  category: z.enum(['dance', 'comedy', 'education', 'lifestyle', 'all']).default('all'),
  timeRange: z.enum(['24h', '7d', '30d']).default('7d'),
  limit: z.number().int().min(1).max(50).default(20),
})

// Analysis result schema
export const analysisResultSchema = z.object({
  videoId: z.string(),
  url: z.string().url(),
  title: z.string(),
  description: z.string(),
  trendScore: z.number().min(0).max(100),
  metrics: z.object({
    views: z.number().int().nonnegative(),
    likes: z.number().int().nonnegative(),
    shares: z.number().int().nonnegative(),
    comments: z.number().int().nonnegative(),
    engagementRate: z.number().nonnegative(),
  }),
  audio: z.object({
    trackName: z.string().optional(),
    artist: z.string().optional(),
    useCount: z.number().int().nonnegative(),
  }).optional(),
  hashtags: z.array(z.object({
    tag: z.string(),
    viewCount: z.number().int().nonnegative(),
  })),
  createdAt: z.string().datetime(),
})

// Export request schema
export const exportRequestSchema = z.object({
  format: z.enum(['json', 'csv', 'pdf']),
  includeMetrics: z.boolean().default(true),
  includeHashtags: z.boolean().default(true),
})

// Type exports
export type TikTokUrl = z.infer<typeof tikTokUrlSchema>
export type TrendAnalysisInput = z.infer<typeof trendAnalysisSchema>
export type BatchAnalysisInput = z.infer<typeof batchAnalysisSchema>
export type TrendSearchInput = z.infer<typeof trendSearchSchema>
export type AnalysisResult = z.infer<typeof analysisResultSchema>
export type ExportRequest = z.infer<typeof exportRequestSchema>
