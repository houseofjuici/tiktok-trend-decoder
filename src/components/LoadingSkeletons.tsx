import { Trend } from '@/types';

interface TrendCardSkeletonProps {
  count?: number;
}

export default function TrendCardSkeleton({ count = 6 }: TrendCardSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="trend-card rounded-xl p-6 animate-stagger-in shimmer"
          style={{ animationDelay: `${i * 100}ms` }}
          aria-hidden="true"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div 
                className="w-8 h-8 rounded-lg"
                style={{ background: 'var(--color-elevated)' }}
              />
              <div className="space-y-2">
                <div 
                  className="h-5 rounded w-32"
                  style={{ background: 'var(--color-elevated)' }}
                />
                <div 
                  className="h-4 rounded w-20"
                  style={{ background: 'var(--color-elevated)' }}
                />
              </div>
            </div>
            <div 
              className="h-6 rounded-full w-28"
              style={{ background: 'var(--color-elevated)' }}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div 
                className="h-4 rounded w-20"
                style={{ background: 'var(--color-elevated)' }}
              />
              <div 
                className="h-5 rounded w-16"
                style={{ background: 'var(--color-elevated)' }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div 
                className="h-4 rounded w-16"
                style={{ background: 'var(--color-elevated)' }}
              />
              <div 
                className="h-5 rounded w-20"
                style={{ background: 'var(--color-elevated)' }}
              />
            </div>

            <div className="flex items-center justify-between">
              <div 
                className="h-4 rounded w-28"
                style={{ background: 'var(--color-elevated)' }}
              />
              <div className="flex items-center gap-2">
                <div 
                  className="w-24 h-2 rounded-full"
                  style={{ background: 'var(--color-elevated)' }}
                />
                <div 
                  className="h-5 rounded w-8"
                  style={{ background: 'var(--color-elevated)' }}
                />
              </div>
            </div>

            <div 
              className="h-4 rounded w-full mt-3"
              style={{ background: 'var(--color-elevated)' }}
            />
            <div 
              className="h-4 rounded w-3/4"
              style={{ background: 'var(--color-elevated)' }}
            />
          </div>
        </div>
      ))}
    </>
  );
}

interface SearchBarSkeletonProps {
  show?: boolean;
}

export function SearchBarSkeleton({ show = true }: SearchBarSkeletonProps) {
  if (!show) return null;

  return (
    <div className="decode-panel rounded-xl p-6 mb-6 animate-pulse" aria-hidden="true">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <div 
            className="w-full h-12 rounded-lg"
            style={{ background: 'var(--color-midnight)', border: '1px solid rgba(107, 114, 128, 0.4)' }}
          />
        </div>
        <div 
          className="w-full h-12 rounded-lg"
          style={{ background: 'var(--color-midnight)', border: '1px solid rgba(107, 114, 128, 0.4)' }}
        />
        <div 
          className="w-full h-12 rounded-lg"
          style={{ background: 'var(--color-midnight)', border: '1px solid rgba(107, 114, 128, 0.4)' }}
        />
      </div>
      <div className="flex gap-3 mt-4">
        <div 
          className="h-10 rounded-lg w-24"
          style={{ background: 'linear-gradient(135deg, var(--color-slime) 0%, #1acc00 100%)' }}
        />
        <div 
          className="h-10 rounded-lg w-16"
          style={{ background: 'var(--color-elevated)' }}
        />
      </div>
    </div>
  );
}

interface StatsSkeletonProps {
  show?: boolean;
}

export function StatsSkeleton({ show = true }: StatsSkeletonProps) {
  if (!show) return null;

  return (
    <>
      {show && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="trend-card rounded-xl p-6 animate-stagger-in shimmer"
              style={{ animationDelay: `${i * 50}ms` }}
              aria-hidden="true"
            >
              <div 
                className="h-4 rounded w-24 mb-3"
                style={{ background: 'var(--color-elevated)' }}
              />
              <div 
                className="h-9 rounded w-16"
                style={{ background: 'var(--color-elevated)' }}
              />
              <div 
                className="h-4 rounded w-32 mt-3"
                style={{ background: 'var(--color-elevated)' }}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
