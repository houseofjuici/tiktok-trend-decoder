import { Trend } from '@/types';

interface TrendCardProps {
  trend: Trend;
  onClick: () => void;
  index?: number;
}

export default function TrendCard({ trend, onClick, index = 0 }: TrendCardProps) {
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
      className={`trend-card p-6 cursor-pointer animate-stagger-in stagger-${Math.min(index + 1, 10)} keyboard-nav-focus`}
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
            <h3 className="text-headline text-lg">{trend.name}</h3>
            <p className="text-analysis text-sm capitalize">{trend.type}</p>
          </div>
        </div>
        {trend.isEarlyWarning && (
          <span 
            className="px-3 py-1 text-xs font-semibold rounded-full"
            style={{
              background: 'rgba(255, 46, 136, 0.2)',
              color: 'var(--color-rose)',
              border: '1px solid rgba(255, 46, 136, 0.4)',
              boxShadow: '0 0 10px rgba(255, 46, 136, 0.2)'
            }}
          >
            EARLY WARNING
          </span>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-analysis text-sm">Growth Rate</span>
          <span 
            className={`font-semibold ${trend.growthRate > 50 ? 'text-[#2AFF00]' : 'text-[#00F0FF]'}`}
            style={{ textShadow: trend.growthRate > 50 ? '0 0 10px rgba(42, 255, 0, 0.3)' : '0 0 10px rgba(0, 240, 255, 0.3)' }}
          >
            +{trend.growthRate.toFixed(1)}%
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-analysis text-sm">Usage</span>
          <span className="font-semibold text-headline">{formatNumber(trend.usageCount)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-analysis text-sm">Trending Score</span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ 
                  width: `${trend.trendingScore}%`,
                  background: `linear-gradient(90deg, #2AFF00 0%, #00F0FF 100%)`,
                  boxShadow: '0 0 10px rgba(42, 255, 0, 0.3)'
                }}
              />
            </div>
            <span className="font-semibold text-headline">{trend.trendingScore}</span>
          </div>
        </div>

        {trend.description && (
          <p className="text-analysis text-sm line-clamp-2 mt-2">{trend.description}</p>
        )}
      </div>
    </article>
  );
}
