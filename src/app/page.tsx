'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { Trend, TrendDetails } from '@/types';
import TrendCard from '@/components/TrendCard';
import TrendDetailsModal from '@/components/TrendDetailsModal';
import SearchBar from '@/components/SearchBar';
import CommandPalette from '@/components/CommandPalette';
import KeyboardShortcutsModal from '@/components/KeyboardShortcutsModal';
import SettingsModal from '@/components/SettingsModal';
import Toaster, { useToast } from '@/components/Toaster';
import TrendCardSkeleton, {
  SearchBarSkeleton,
  StatsSkeleton,
} from '@/components/LoadingSkeletons';
import EmptyState from '@/components/EmptyState';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useNotificationManager } from '@/hooks/useNotificationManager';
import { loadSettings, AppSettings } from '@/lib/settings';
import { cacheData, getCachedData, isOnline, addNetworkStatusListener } from '@/lib/offline';

export default function Home() {
  // State
  const [trends, setTrends] = useState<Trend[]>([]);
  const [selectedTrend, setSelectedTrend] = useState<TrendDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [isOnline, setIsOnline] = useState(() => {
    if (typeof window !== 'undefined') {
      return navigator.onLine;
    }
    return true;
  });
  const [focusedIndex, setFocusedIndex] = useState(-1);

  // Modals
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Settings
  const [settings, setSettings] = useState<AppSettings>(loadSettings());

  // Toast notifications
  const { toasts, showToast, removeToast } = useToast();

  // Search input ref for keyboard focus
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Notification manager
  const notificationManager = useNotificationManager({
    enabled: settings.notifications.enabled,
    onNotificationClick: (trendId) => {
      handleTrendClick(trendId);
    },
  });

  // Load trends on mount
  useEffect(() => {
    loadTrends();
  }, []);

  // Listen for online/offline events
  useEffect(() => {
    const cleanup = addNetworkStatusListener((online) => {
      setIsOnline(online);
      if (online) {
        showToast('info', 'You\'re back online!');
        loadTrends(); // Refresh data when back online
      } else {
        showToast('warning', 'You\'re offline. Showing cached data.');
      }
    });

    return cleanup;
  }, []);

  // Check for trend notifications when trends load
  useEffect(() => {
    if (trends.length > 0 && !isLoading) {
      notificationManager.checkAndNotify(trends);
    }
  }, [trends, isLoading]);

  // Define callbacks BEFORE using them in hooks
  const loadTrends = useCallback(async () => {
    try {
      setIsLoading(true);

      // Try offline cache first
      if (!isOnline && settings.offline.enabled) {
        const cached = getCachedData<Trend[]>(settings.offline.cacheTTL);
        if (cached) {
          setTrends(cached);
          setIsLoading(false);
          return;
        }
      }

      const response = await fetch('/api/trends?limit=20');
      const data = await response.json();

      if (data.success) {
        setTrends(data.data);

        // Cache data for offline use
        if (settings.offline.enabled) {
          cacheData(data.data);
        }
      } else {
        showToast('error', 'Failed to load trends');
      }
    } catch (error) {
      console.error('Error loading trends:', error);

      // Try to load from cache on error
      if (settings.offline.enabled) {
        const cached = getCachedData<Trend[]>(settings.offline.cacheTTL);
        if (cached) {
          setTrends(cached);
          showToast('info', 'Showing cached data due to connection error');
        } else {
          showToast('error', 'Error loading trends');
        }
      } else {
        showToast('error', 'Error loading trends');
      }
    } finally {
      setIsLoading(false);
    }
  }, [isOnline, settings.offline.enabled, settings.offline.cacheTTL]);

  const handleExport = useCallback(async () => {
    try {
      setIsExporting(true);
      const response = await fetch('/api/export');

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `tiktok-trends-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        showToast('success', 'Trends exported successfully');
      } else {
        showToast('error', 'Failed to export trends');
      }
    } catch (error) {
      console.error('Error exporting:', error);
      showToast('error', 'Error exporting trends');
    } finally {
      setIsExporting(false);
    }
  }, []);

  const handleSearch = async (query: string, filters?: { type?: string; minGrowthRate?: number }) => {
    if (!query) {
      loadTrends();
      return;
    }

    try {
      setIsSearching(true);
      const params = new URLSearchParams({ q: query });
      if (filters?.type) params.append('type', filters.type);
      if (filters?.minGrowthRate !== undefined)
        params.append('minGrowthRate', filters.minGrowthRate.toString());

      const response = await fetch(`/api/search?${params.toString()}`);
      const data = await response.json();

      if (data.success) {
        setTrends(data.data);
        showToast('success', `Found ${data.count} results`);
      } else {
        showToast('error', 'Search failed');
      }
    } catch (error) {
      console.error('Error searching:', error);
      showToast('error', 'Error searching trends');
    } finally {
      setIsSearching(false);
    }
  };

  const handleTrendClick = async (trendId: string) => {
    try {
      const response = await fetch(`/api/trends/${trendId}`);
      const data = await response.json();

      if (data.success) {
        setSelectedTrend(data.data);
      } else {
        showToast('error', 'Failed to load trend details');
      }
    } catch (error) {
      console.error('Error loading trend details:', error);
      showToast('error', 'Error loading trend details');
    }
  };

  const handleSeed = async () => {
    try {
      setIsSeeding(true);
      const response = await fetch('/api/seed', { method: 'POST' });
      const data = await response.json();

      if (data.success) {
        showToast('success', 'Database seeded successfully');
        loadTrends();
      } else {
        showToast('error', 'Failed to seed database');
      }
    } catch (error) {
      console.error('Error seeding:', error);
      showToast('error', 'Error seeding database');
    } finally {
      setIsSeeding(false);
    }
  };

  const handleSettingsChange = (newSettings: AppSettings) => {
    setSettings(newSettings);
    showToast('success', 'Settings saved successfully');
  };

  const earlyWarningCount = trends.filter((t) => t.isEarlyWarning).length;

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-void)' }}>
      {/* Header */}
      <header className="border-b" style={{ background: 'var(--color-midnight)', borderColor: 'rgba(107, 114, 128, 0.3)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3" style={{ color: 'var(--color-chrome-liquid)' }}>
                <span 
                  className="text-4xl"
                  style={{ 
                    filter: 'drop-shadow(0 0 10px rgba(42, 255, 0, 0.5))',
                    animation: 'slimePulse 2s ease-in-out infinite'
                  }}
                >
                  📈
                </span>
                TikTok Trend Decoder
              </h1>
              <p className="mt-1 flex items-center gap-2" style={{ color: 'var(--color-chrome-dirty)' }}>
                Early trend detection for creators
                {!isOnline && (
                  <span 
                    className="px-2 py-1 text-xs rounded-full font-medium"
                    style={{
                      background: 'rgba(255, 159, 10, 0.2)',
                      color: '#ff9f0a',
                      border: '1px solid rgba(255, 159, 10, 0.4)'
                    }}
                  >
                    Offline Mode
                  </span>
                )}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleSeed}
                disabled={isSeeding}
                className="btn-meridian btn-secondary px-4 py-2 rounded-lg font-medium min-h-[44px] disabled:opacity-50"
                title="Seed database with sample data"
              >
                {isSeeding ? 'Seeding...' : '🔄 Seed Data'}
              </button>

              <button
                onClick={handleExport}
                disabled={isExporting}
                className="btn-meridian btn-primary px-4 py-2 rounded-lg font-medium min-h-[44px] disabled:opacity-50"
                title="Export trends as CSV (⌘+E)"
              >
                {isExporting ? 'Exporting...' : '📥 Export CSV'}
              </button>

              <button
                onClick={() => setShowSettings(true)}
                className="btn-meridian btn-secondary px-4 py-2 rounded-lg font-medium min-h-[44px]"
                title="Open settings (⌘+,)"
              >
                ⚙️
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        {isLoading ? (
          <StatsSkeleton />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="trend-card p-6 animate-stagger-in stagger-1">
              <p className="text-sm font-medium" style={{ color: 'var(--color-chrome-dirty)' }}>Total Trends</p>
              <p 
                className="text-3xl font-bold mt-1"
                style={{ 
                  color: 'var(--color-slime)',
                  textShadow: '0 0 15px rgba(42, 255, 0, 0.4)'
                }}
              >
                {trends.length}
              </p>
            </div>

            <div className="trend-card p-6 animate-stagger-in stagger-2">
              <p className="text-sm font-medium" style={{ color: 'var(--color-chrome-dirty)' }}>Early Warnings</p>
              <p 
                className="text-3xl font-bold mt-1"
                style={{ 
                  color: 'var(--color-rose)',
                  textShadow: '0 0 15px rgba(255, 46, 136, 0.4)'
                }}
              >
                {earlyWarningCount}
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-chrome-dirty)' }}>Trends growing &gt;50% WoW</p>
            </div>

            <div className="trend-card p-6 animate-stagger-in stagger-3">
              <p className="text-sm font-medium" style={{ color: 'var(--color-chrome-dirty)' }}>Last Updated</p>
              <p className="text-lg font-bold mt-1" style={{ color: 'var(--color-cyan)' }}>{new Date().toLocaleDateString()}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-chrome-dirty)' }}>
                Data refreshes every {Math.floor(settings.preferences.refreshInterval / 60)} hours
              </p>
            </div>
          </div>
        )}

        {/* Search */}
        {isLoading ? <SearchBarSkeleton /> : <SearchBar onSearch={handleSearch} isLoading={isSearching} inputRef={searchInputRef} />}

        {/* Early Warning Banner */}
        {!isLoading && earlyWarningCount > 0 && (
          <div 
            className="rounded-xl p-4 mb-6 decode-pulse"
            style={{
              background: 'rgba(255, 46, 136, 0.15)',
              border: '1px solid rgba(255, 46, 136, 0.4)'
            }}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">🚨</span>
              <div>
                <h3 className="font-semibold" style={{ color: 'var(--color-rose)' }}>
                  {earlyWarningCount} Early Warning Trend{earlyWarningCount > 1 ? 's' : ''}
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-chrome-dirty)' }}>
                  These trends are growing rapidly and have high viral potential. Click to learn more.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Trend Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TrendCardSkeleton count={6} />
          </div>
        ) : trends.length === 0 ? (
          <EmptyState type="search" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trends.map((trend, index) => (
              <div
                key={trend.id}
                onClick={() => handleTrendClick(trend.id)}
                className={
                  focusedIndex === index
                    ? 'rounded-xl ring-2 ring-[var(--color-slime)]'
                    : ''
                }
                style={focusedIndex === index ? { boxShadow: '0 0 20px rgba(42, 255, 0, 0.4)' } : {}}
              >
                <TrendCard trend={trend} onClick={() => handleTrendClick(trend.id)} index={index} />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t mt-12" style={{ background: 'var(--color-midnight)', borderColor: 'rgba(107, 114, 128, 0.3)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm" style={{ color: 'var(--color-chrome-dirty)' }}>
            TikTok Trend Decoder MVP — Built with Next.js, TypeScript, and Tailwind CSS
          </p>
          <p className="text-center text-xs mt-2" style={{ color: 'var(--color-chrome-dirty)' }}>
            Press <kbd className="px-2 py-1 rounded text-xs" style={{ background: 'var(--color-panel)', border: '1px solid rgba(107, 114, 128, 0.3)' }}>?</kbd> for keyboard shortcuts
          </p>
        </div>
      </footer>

      {/* Modals */}
      {selectedTrend && (
        <TrendDetailsModal trend={selectedTrend} onClose={() => setSelectedTrend(null)} />
      )}

      <CommandPalette
        isOpen={showCommandPalette}
        onClose={() => setShowCommandPalette(false)}
        onNavigate={() => {}}
        onRefresh={loadTrends}
        onExport={handleExport}
        onOpenSettings={() => setShowSettings(true)}
        onFocusSearch={() => searchInputRef.current?.focus()}
        onShowHelp={() => setShowKeyboardShortcuts(true)}
      />

      <KeyboardShortcutsModal
        isOpen={showKeyboardShortcuts}
        onClose={() => setShowKeyboardShortcuts(false)}
      />

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onSettingsChange={handleSettingsChange}
      />

      {/* Toast Notifications */}
      <Toaster toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
