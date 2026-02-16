'use client';

import { TrendDetails } from '@/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TrendDetailsModalProps {
  trend: TrendDetails | null;
  onClose: () => void;
}

export default function TrendDetailsModal({ trend, onClose }: TrendDetailsModalProps) {
  if (!trend) return null;

  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trend-details-title"
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex items-start justify-between">
            <div>
              <h2 id="trend-details-title" className="text-2xl font-bold text-gray-900">{trend.name}</h2>
              <p className="text-sm text-gray-500 capitalize mt-1">{trend.type}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl font-light"
              aria-label="Close trend details"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Early Warning Banner */}
          {trend.isEarlyWarning && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🚨</span>
                <div>
                  <h3 className="font-semibold text-red-800">Early Warning: Viral Potential</h3>
                  <p className="text-sm text-red-700">This trend is growing rapidly and has high viral potential.</p>
                </div>
              </div>
            </div>
          )}

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <p className="text-sm text-blue-600 font-medium">Growth Rate</p>
              <p className="text-2xl font-bold text-blue-900">+{trend.growthRate.toFixed(1)}%</p>
              <p className="text-xs text-blue-600 mt-1">Week-over-week</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
              <p className="text-sm text-purple-600 font-medium">Total Usage</p>
              <p className="text-2xl font-bold text-purple-900">{formatNumber(trend.usageCount)}</p>
              <p className="text-xs text-purple-600 mt-1">Videos using this trend</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
              <p className="text-sm text-green-600 font-medium">Trending Score</p>
              <p className="text-2xl font-bold text-green-900">{trend.trendingScore}/100</p>
              <p className="text-xs text-green-600 mt-1">Composite score</p>
            </div>
          </div>

          {/* Growth Chart */}
          {trend.historicalData && trend.historicalData.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Growth Over Time</h3>
              <div role="img" aria-label={`Line chart showing ${trend.name} growth over time`}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trend.historicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="date"
                      stroke="#6b7280"
                      fontSize={12}
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    />
                    <YAxis stroke="#6b7280" fontSize={12} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value?: number) => value !== undefined ? formatNumber(value) : ''}
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    />
                    <Line
                      type="monotone"
                      dataKey="usageCount"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Description */}
          {trend.description && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">About</h3>
              <p className="text-gray-700">{trend.description}</p>
            </div>
          )}

          {/* Top Creators */}
          {trend.topCreators && trend.topCreators.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Top Creators</h3>
              <div className="flex flex-wrap gap-2">
                {trend.topCreators.map((creator, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                  >
                    {creator}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Example Video */}
          {trend.exampleVideo && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Example Video</h3>
              <a
                href={trend.exampleVideo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                </svg>
                Watch on TikTok
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
