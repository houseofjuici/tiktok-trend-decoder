/**
 * Export utilities for client-side data export
 * Supports JSON, CSV, and other formats
 */

import { Trend } from '@/types';

/**
 * Export data as JSON file
 */
export function exportAsJSON(
  data: any[],
  filename: string = `export-${Date.now()}.json`
): void {
  try {
    const json = JSON.stringify(data, null, 2);
    downloadFile(json, filename, 'application/json');
  } catch (error) {
    console.error('Error exporting JSON:', error);
    throw new Error('Failed to export data as JSON');
  }
}

/**
 * Export trends as CSV file
 */
export function exportAsCSV(
  trends: Trend[],
  filename: string = `tiktok-trends-${new Date().toISOString().split('T')[0]}.csv`
): void {
  try {
    if (trends.length === 0) {
      throw new Error('No data to export');
    }

    const headers = [
      'ID',
      'Name',
      'Hashtag',
      'Type',
      'Usage Count',
      'Growth Rate',
      'Trending Score',
      'Is Early Warning',
      'Created At',
    ];

    const rows = trends.map((trend) => [
      trend.id,
      escapeCSV(trend.name),
      escapeCSV(trend.type === 'hashtag' ? `#${trend.name}` : trend.name),
      trend.type,
      trend.usageCount.toString(),
      trend.growthRate.toFixed(2),
      trend.trendingScore.toFixed(2),
      trend.isEarlyWarning ? 'Yes' : 'No',
      new Date(trend.createdAt).toISOString(),
    ]);

    const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join(
      '\n'
    );

    // Add BOM for Excel compatibility with UTF-8
    const BOM = '\uFEFF';
    downloadFile(BOM + csv, filename, 'text/csv;charset=utf-8');
  } catch (error) {
    console.error('Error exporting CSV:', error);
    throw new Error('Failed to export data as CSV');
  }
}

/**
 * Escape CSV values to handle commas and quotes
 */
function escapeCSV(value: string): string {
  const stringValue = String(value);
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
}

/**
 * Download file in browser
 */
function downloadFile(
  content: string,
  filename: string,
  mimeType: string
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

/**
 * Copy data to clipboard
 */
export async function copyToClipboard(
  data: any[],
  format: 'json' | 'csv' = 'json'
): Promise<void> {
  try {
    let content: string;

    if (format === 'json') {
      content = JSON.stringify(data, null, 2);
    } else {
      // Convert to CSV
      if (data.length === 0) {
        throw new Error('No data to copy');
      }

      const headers = Object.keys(data[0]);
      const rows = data.map((item) =>
        headers.map((header) => {
          const value = item[header];
          return escapeCSV(String(value ?? ''));
        })
      );

      content = [headers.join(','), ...rows.map((row) => row.join(','))].join(
        '\n'
      );
    }

    await navigator.clipboard.writeText(content);
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    throw new Error('Failed to copy to clipboard');
  }
}

/**
 * Export data with progress callback
 */
export async function exportWithProgress(
  trends: Trend[],
  format: 'json' | 'csv' = 'csv',
  onProgress?: (progress: number) => void
): Promise<void> {
  const total = trends.length;
  const chunkSize = 100;

  for (let i = 0; i < total; i += chunkSize) {
    const chunk = trends.slice(i, i + chunkSize);
    const progress = Math.min(((i + chunkSize) / total) * 100, 100);

    if (onProgress) {
      onProgress(progress);
    }

    // Simulate async work (in real scenario, this might be server-side)
    await new Promise((resolve) => setTimeout(resolve, 10));
  }

  // Final export
  const filename = `tiktok-trends-${new Date().toISOString().split('T')[0]}.${format}`;

  if (format === 'json') {
    exportAsJSON(trends, filename);
  } else {
    exportAsCSV(trends, filename);
  }
}

/**
 * Generate export summary
 */
export function generateExportSummary(trends: Trend[]): {
  totalTrends: number;
  earlyWarnings: number;
  avgGrowthRate: number;
  topCategories: string[];
  exportDate: string;
} {
  const earlyWarnings = trends.filter((t) => t.isEarlyWarning).length;
  const avgGrowthRate =
    trends.reduce((sum, t) => sum + t.growthRate, 0) / trends.length;

  // Get top categories
  const categoryCounts: Record<string, number> = {};
  trends.forEach((trend) => {
    categoryCounts[trend.type] = (categoryCounts[trend.type] || 0) + 1;
  });

  const topCategories = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([category]) => category);

  return {
    totalTrends: trends.length,
    earlyWarnings,
    avgGrowthRate: Math.round(avgGrowthRate * 100) / 100,
    topCategories,
    exportDate: new Date().toISOString(),
  };
}

/**
 * Validate export data
 */
export function validateExportData(data: any[]): boolean {
  if (!Array.isArray(data)) {
    return false;
  }

  if (data.length === 0) {
    return false;
  }

  // Check if first item has required fields
  const firstItem = data[0];
  const requiredFields = ['id', 'name', 'hashtag', 'type'];

  return requiredFields.every((field) => field in firstItem);
}

/**
 * Get export file size estimate
 */
export function estimateFileSize(
  trends: Trend[],
  format: 'json' | 'csv'
): string {
  const avgItemSize = 200; // Average bytes per trend
  const estimatedBytes = trends.length * avgItemSize;

  const formatMultiplier = format === 'json' ? 1.5 : 1; // JSON is typically larger
  const finalSize = estimatedBytes * formatMultiplier;

  if (finalSize < 1024) {
    return `${Math.round(finalSize)} B`;
  } else if (finalSize < 1024 * 1024) {
    return `${Math.round(finalSize / 1024)} KB`;
  } else {
    return `${Math.round(finalSize / (1024 * 1024))} MB`;
  }
}
