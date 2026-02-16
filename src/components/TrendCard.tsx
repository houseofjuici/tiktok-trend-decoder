import { Trend } from '@/types';

interface TrendCardProps {
  trend: Trend;
  onClick: () => void;
}

export default function TrendCard({ trend, onClick }: TrendCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hashtag':
        return '#️⃣';
      case 'audio':
        return '🎵';
      case 'challenge':
        return '🎯';
      default:
        return '📈';
    }
  };

  return (
    <article
      onClick={onClick}
      className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer border border-gray-100 focus-within:ring-4 focus-within:ring-blue-500"
      role="button"
      tabIndex={0}
      aria-label={`${trend.name} - ${trend.type} trend with ${trend.growthRate.toFixed(1)}% growth rate`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getTypeIcon(trend.type)}</span>
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{trend.name}</h3>
            <p className="text-sm text-gray-500 capitalize">{trend.type}</p>
          </div>
        </div>
        {trend.isEarlyWarning && (
          <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">
            EARLY WARNING
          </span>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Growth Rate</span>
          <span className={`font-semibold ${trend.growthRate > 50 ? 'text-green-600' : 'text-blue-600'}`}>
            +{trend.growthRate.toFixed(1)}%
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Usage</span>
          <span className="font-semibold text-gray-900">{formatNumber(trend.usageCount)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Trending Score</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                style={{ width: `${trend.trendingScore}%` }}
              />
            </div>
            <span className="font-semibold text-gray-900">{trend.trendingScore}</span>
          </div>
        </div>

        {trend.description && (
          <p className="text-sm text-gray-600 line-clamp-2 mt-2">{trend.description}</p>
        )}
      </div>
    </article>
  );
}
