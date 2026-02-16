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
          className="bg-white rounded-xl shadow-md p-6 border border-gray-100 animate-pulse"
          aria-hidden="true"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-200 rounded-lg" />
              <div className="space-y-2">
                <div className="h-5 bg-gray-200 rounded w-32" />
                <div className="h-4 bg-gray-200 rounded w-20" />
              </div>
            </div>
            <div className="h-6 bg-gray-200 rounded-full w-28" />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-4 bg-gray-200 rounded w-20" />
              <div className="h-5 bg-gray-200 rounded w-16" />
            </div>

            <div className="flex items-center justify-between">
              <div className="h-4 bg-gray-200 rounded w-16" />
              <div className="h-5 bg-gray-200 rounded w-20" />
            </div>

            <div className="flex items-center justify-between">
              <div className="h-4 bg-gray-200 rounded w-28" />
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full" />
                <div className="h-5 bg-gray-200 rounded w-8" />
              </div>
            </div>

            <div className="h-4 bg-gray-200 rounded w-full mt-3" />
            <div className="h-4 bg-gray-200 rounded w-3/4" />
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
    <div className="bg-white rounded-xl shadow-md p-6 mb-6 animate-pulse" aria-hidden="true">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <div className="w-full h-12 bg-gray-200 rounded-lg" />
        </div>
        <div className="w-full h-12 bg-gray-200 rounded-lg" />
        <div className="w-full h-12 bg-gray-200 rounded-lg" />
      </div>
      <div className="flex gap-3 mt-4">
        <div className="h-10 bg-gray-200 rounded-lg w-24" />
        <div className="h-10 bg-gray-200 rounded-lg w-16" />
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
              className="bg-white rounded-xl shadow-md p-6 animate-pulse"
              aria-hidden="true"
            >
              <div className="h-4 bg-gray-200 rounded w-24 mb-3" />
              <div className="h-9 bg-gray-200 rounded w-16" />
              <div className="h-4 bg-gray-200 rounded w-32 mt-3" />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
