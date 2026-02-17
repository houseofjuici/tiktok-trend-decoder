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
      className="modal-backdrop fixed inset-0 flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trend-details-title"
    >
      <div className="decode-panel max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl">
        {/* Header */}
        <div className="sticky top-0 p-6 rounded-t-2xl border-b border-gray-800 backdrop-blur-xl">
          <div className="flex items-start justify-between">
            <div>
              <h2 id="trend-details-title" className="text-headline text-2xl font-bold">{trend.name}</h2>
              <p className="text-analysis text-sm capitalize mt-1">{trend.type}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200 text-2xl font-light transition-colors"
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
            <div 
              className="rounded-lg p-4 decode-pulse"
              style={{
                background: 'rgba(255, 46, 136, 0.15)',
                border: '1px solid rgba(255, 46, 136, 0.4)'
              }}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">🚨</span>
                <div>
                  <h3 className="font-semibold" style={{ color: 'var(--color-rose)' }}>Early Warning: Viral Potential</h3>
                  <p className="text-sm" style={{ color: 'var(--color-chrome-dirty)' }}>This trend is growing rapidly and has high viral potential.</p>
                </div>
              </div>
            </div>
          )}

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div 
              className="rounded-lg p-4 trend-card"
              style={{ background: 'rgba(42, 255, 0, 0.1)', border: '1px solid rgba(42, 255, 0, 0.3)' }}
            >
              <p className="text-sm font-medium" style={{ color: 'var(--color-slime)' }}>Growth Rate</p>
              <p 
                className="text-2xl font-bold mt-1"
                style={{ 
                  color: 'var(--color-slime)',
                  textShadow: '0 0 15px rgba(42, 255, 0, 0.5)'
                }}
              >
                +{trend.growthRate.toFixed(1)}%
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-chrome-dirty)' }}>Week-over-week</p>
            </div>

            <div 
              className="rounded-lg p-4 trend-card"
              style={{ background: 'rgba(0, 240, 255, 0.1)', border: '1px solid rgba(0, 240, 255, 0.3)' }}
            >
              <p className="text-sm font-medium" style={{ color: 'var(--color-cyan)' }}>Total Usage</p>
              <p 
                className="text-2xl font-bold mt-1"
                style={{ 
                  color: 'var(--color-cyan)',
                  textShadow: '0 0 15px rgba(0, 240, 255, 0.5)'
                }}
              >
                {formatNumber(trend.usageCount)}
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-chrome-dirty)' }}>Videos using this trend</p>
            </div>

            <div 
              className="rounded-lg p-4 trend-card"
              style={{ background: 'rgba(42, 255, 0, 0.1)', border: '1px solid rgba(42, 255, 0, 0.3)' }}
            >
              <p className="text-sm font-medium" style={{ color: 'var(--color-slime)' }}>Trending Score</p>
              <p 
                className="text-2xl font-bold mt-1"
                style={{ 
                  color: 'var(--color-slime)',
                  textShadow: '0 0 15px rgba(42, 255, 0, 0.5)'
                }}
              >
                {trend.trendingScore}/100
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-chrome-dirty)' }}>Composite score</p>
            </div>
          </div>

          {/* Growth Chart */}
          {trend.historicalData && trend.historicalData.length > 0 && (
            <div className="trend-card rounded-lg p-4">
              <h3 className="text-headline font-semibold mb-4">Growth Over Time</h3>
              <div role="img" aria-label={`Line chart showing ${trend.name} growth over time`}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trend.historicalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                    <XAxis
                      dataKey="date"
                      stroke="#5B5B5B"
                      fontSize={12}
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    />
                    <YAxis stroke="#5B5B5B" fontSize={12} />
                    <Tooltip
                      contentStyle={{ 
                        backgroundColor: 'var(--color-elevated)', 
                        border: '1px solid rgba(42, 255, 0, 0.3)', 
                        borderRadius: '8px',
                        color: 'var(--color-chrome-liquid)'
                      }}
                      formatter={(value?: number) => value !== undefined ? formatNumber(value) : ''}
                      labelFormatter={(value) => new Date(value).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    />
                    <Line
                      type="monotone"
                      dataKey="usageCount"
                      stroke="#2AFF00"
                      strokeWidth={2}
                      dot={{ fill: '#2AFF00', r: 4, style: { filter: 'drop-shadow(0 0 6px rgba(42, 255, 0, 0.6))' } }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Description */}
          {trend.description && (
            <div>
              <h3 className="text-headline font-semibold mb-2">About</h3>
              <p className="text-analysis">{trend.description}</p>
            </div>
          )}

          {/* Top Creators */}
          {trend.topCreators && trend.topCreators.length > 0 && (
            <div>
              <h3 className="text-headline font-semibold mb-3">Top Creators</h3>
              <div className="flex flex-wrap gap-2">
                {trend.topCreators.map((creator, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full text-sm font-medium trend-card"
                    style={{
                      color: 'var(--color-chrome-liquid)',
                      background: 'var(--color-panel)',
                      border: '1px solid rgba(107, 114, 128, 0.3)'
                    }}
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
              <h3 className="text-headline font-semibold mb-2">Example Video</h3>
              <a
                href={trend.exampleVideo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition-all duration-200 hover:scale-105"
                style={{ 
                  color: 'var(--color-cyan)',
                  textShadow: '0 0 10px rgba(0, 240, 255, 0.3)'
                }}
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
