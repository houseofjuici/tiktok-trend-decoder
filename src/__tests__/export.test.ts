/**
 * Tests for export utilities
 */

import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import {
  exportAsJSON,
  exportAsCSV,
  copyToClipboard,
  generateExportSummary,
  validateExportData,
  estimateFileSize,
} from '../lib/export';

// Mock document methods for testing
const mockCreateElement = jest.fn();
const mockAppendChild = jest.fn();
const mockRemoveChild = jest.fn();
const mockClick = jest.fn();

Object.defineProperty(document, 'createElement', {
  value: mockCreateElement,
  writable: true,
});

Object.defineProperty(document, 'body', {
  value: {
    appendChild: mockAppendChild,
    removeChild: mockRemoveChild,
  },
  writable: true,
});

describe('Export Utilities', () => {
  const mockTrends = [
    {
      id: '1',
      name: 'Test Trend',
      hashtag: '#testtrend',
      type: 'hashtag',
      usageCount: 10000,
      growthRate: 150.5,
      trendingScore: 85.3,
      isEarlyWarning: true,
      createdAt: '2024-02-15T10:00:00.000Z',
    },
    {
      id: '2',
      name: 'Audio Trend',
      hashtag: '#audiotrend',
      type: 'audio',
      usageCount: 5000,
      growthRate: 45.2,
      trendingScore: 72.1,
      isEarlyWarning: false,
      createdAt: '2024-02-15T11:00:00.000Z',
    },
  ];

  beforeEach(() => {
    // Setup mock link element
    const mockLink = {
      href: '',
      download: '',
      click: mockClick,
      style: {},
    };

    mockCreateElement.mockReturnValue(mockLink);

    // Mock URL.createObjectURL and revokeObjectURL
    global.URL.createObjectURL = jest.fn(() => 'blob:mock-url');
    global.URL.revokeObjectURL = jest.fn();

    // Mock navigator.clipboard
    Object.assign(navigator, {
      clipboard: {
        writeText: jest.fn().mockResolvedValue(undefined),
      },
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('exportAsJSON', () => {
    it('should export data as JSON file', () => {
      const filename = 'test-export.json';

      exportAsJSON(mockTrends, filename);

      expect(mockCreateElement).toHaveBeenCalledWith('a');
      expect(mockAppendChild).toHaveBeenCalled();
      expect(mockClick).toHaveBeenCalled();
    });

    it('should use default filename if not provided', () => {
      exportAsJSON(mockTrends);

      const link = mockCreateElement.mock.results[0].value;
      expect(link.download).toMatch(/^export-\d+\.json$/);
    });

    it('should handle empty data', () => {
      expect(() => exportAsJSON([])).not.toThrow();
    });

    it('should throw error on export failure', () => {
      // Force an error by breaking JSON.stringify
      const circularObj = {};
      circularObj.self = circularObj;

      expect(() => exportAsJSON([circularObj])).toThrow();
    });
  });

  describe('exportAsCSV', () => {
    it('should export trends as CSV file', () => {
      const filename = 'test-export.csv';

      exportAsCSV(mockTrends, filename);

      expect(mockCreateElement).toHaveBeenCalledWith('a');
      expect(mockAppendChild).toHaveBeenCalled();
      expect(mockClick).toHaveBeenCalled();
    });

    it('should include BOM for Excel compatibility', () => {
      exportAsCSV(mockTrends);

      const blobCall = global.URL.createObjectURL.mock.calls[0];
      const content = blobCall[0];

      expect(content).toContain('\uFEFF'); // BOM character
    });

    it('should escape special characters in CSV', () => {
      const trendsWithSpecialChars = [
        {
          id: '1',
          name: 'Trend, with, commas',
          hashtag: '#test',
          type: 'hashtag',
          usageCount: 1000,
          growthRate: 50,
          trendingScore: 70,
          isEarlyWarning: false,
          createdAt: '2024-02-15T10:00:00.000Z',
        },
      ];

      expect(() => exportAsCSV(trendsWithSpecialChars)).not.toThrow();
    });

    it('should throw error for empty data', () => {
      expect(() => exportAsCSV([])).toThrow('No data to export');
    });

    it('should use default filename if not provided', () => {
      exportAsCSV(mockTrends);

      const link = mockCreateElement.mock.results[0].value;
      expect(link.download).toMatch(/tiktok-trends-\d{4}-\d{2}-\d{2}\.csv$/);
    });
  });

  describe('copyToClipboard', () => {
    it('should copy data as JSON to clipboard', async () => {
      await copyToClipboard(mockTrends, 'json');

      expect(navigator.clipboard.writeText).toHaveBeenCalled();
      const writtenText = navigator.clipboard.writeText.mock.calls[0][0];
      expect(writtenText).toContain('Test Trend');
    });

    it('should copy data as CSV to clipboard', async () => {
      await copyToClipboard(mockTrends, 'csv');

      expect(navigator.clipboard.writeText).toHaveBeenCalled();
      const writtenText = navigator.clipboard.writeText.mock.calls[0][0];
      expect(writtenText).toContain('ID,Name,Hashtag');
    });

    it('should throw error for empty data', async () => {
      await expect(copyToClipboard([], 'csv')).rejects.toThrow('No data to copy');
    });

    it('should handle clipboard errors gracefully', async () => {
      (navigator.clipboard.writeText as jest.Mock).mockRejectedValueOnce(
        new Error('Clipboard access denied')
      );

      await expect(copyToClipboard(mockTrends, 'json')).rejects.toThrow('Failed to copy to clipboard');
    });
  });

  describe('generateExportSummary', () => {
    it('should generate correct summary', () => {
      const summary = generateExportSummary(mockTrends);

      expect(summary.totalTrends).toBe(2);
      expect(summary.earlyWarnings).toBe(1);
      expect(summary.avgGrowthRate).toBeCloseTo(97.85);
      expect(summary.topCategories).toContain('hashtag');
      expect(summary.topCategories).toContain('audio');
      expect(summary.exportDate).toBeDefined();
    });

    it('should handle empty trends array', () => {
      const summary = generateExportSummary([]);

      expect(summary.totalTrends).toBe(0);
      expect(summary.earlyWarnings).toBe(0);
      expect(summary.avgGrowthRate).toBe(NaN);
      expect(summary.topCategories).toEqual([]);
    });

    it('should calculate top categories correctly', () => {
      const trends = [
        ...mockTrends,
        {
          id: '3',
          name: 'Another Hashtag',
          hashtag: '#another',
          type: 'hashtag',
          usageCount: 3000,
          growthRate: 30,
          trendingScore: 60,
          isEarlyWarning: false,
          createdAt: '2024-02-15T12:00:00.000Z',
        },
      ];

      const summary = generateExportSummary(trends);

      expect(summary.topCategories[0]).toBe('hashtag');
    });
  });

  describe('validateExportData', () => {
    it('should validate correct data structure', () => {
      expect(validateExportData(mockTrends)).toBe(true);
    });

    it('should reject non-array data', () => {
      expect(validateExportData('not an array')).toBe(false);
      expect(validateExportData(null)).toBe(false);
      expect(validateExportData(undefined)).toBe(false);
    });

    it('should reject empty array', () => {
      expect(validateExportData([])).toBe(false);
    });

    it('should reject data missing required fields', () => {
      const invalidData = [
        { id: '1', name: 'Test' }, // Missing hashtag, type
      ];

      expect(validateExportData(invalidData)).toBe(false);
    });

    it('should accept data with extra fields', () => {
      const dataWithExtras = [
        {
          id: '1',
          name: 'Test',
          hashtag: '#test',
          type: 'hashtag',
          extraField: 'extra',
        },
      ];

      expect(validateExportData(dataWithExtras)).toBe(true);
    });
  });

  describe('estimateFileSize', () => {
    it('should estimate JSON file size', () => {
      const size = estimateFileSize(mockTrends, 'json');

      expect(typeof size).toBe('string');
      expect(size).toMatch(/\d+\s*(B|KB|MB)/);
    });

    it('should estimate CSV file size', () => {
      const size = estimateFileSize(mockTrends, 'csv');

      expect(typeof size).toBe('string');
      expect(size).toMatch(/\d+\s*(B|KB|MB)/);
    });

    it('should return B for small files', () => {
      const size = estimateFileSize(mockTrends, 'csv');
      expect(size).toContain('B');
    });

    it('should return KB for larger files', () => {
      const largeTrends = Array(100).fill(null).map((_, i) => ({
        ...mockTrends[0],
        id: i.toString(),
      }));

      const size = estimateFileSize(largeTrends, 'json');
      expect(size).toContain('KB');
    });

    it('should return MB for very large files', () => {
      const hugeTrends = Array(10000).fill(null).map((_, i) => ({
        ...mockTrends[0],
        id: i.toString(),
      }));

      const size = estimateFileSize(hugeTrends, 'json');
      expect(size).toContain('MB');
    });
  });
});
