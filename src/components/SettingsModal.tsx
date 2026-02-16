'use client';

import { useState, useEffect } from 'react';
import { loadSettings, updateSettings, AppSettings } from '@/lib/settings';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsChange?: (settings: AppSettings) => void;
}

export default function SettingsModal({ isOpen, onClose, onSettingsChange }: SettingsModalProps) {
  const [settings, setSettings] = useState<AppSettings>(loadSettings());
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSettings(loadSettings());
      setHasChanges(false);
    }
  }, [isOpen]);

  const handleUpdate = (updates: Partial<AppSettings>) => {
    const newSettings = {
      notifications: { ...settings.notifications, ...updates.notifications },
      preferences: { ...settings.preferences, ...updates.preferences },
      offline: { ...settings.offline, ...updates.offline },
    };
    setSettings(newSettings);
    setHasChanges(true);
  };

  const handleSave = () => {
    updateSettings(settings);
    setHasChanges(false);
    if (onSettingsChange) {
      onSettingsChange(settings);
    }
    onClose();
  };

  const handleCancel = () => {
    setSettings(loadSettings());
    setHasChanges(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="border-b border-gray-200 p-6 sticky top-0 bg-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚙️</span>
              <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
            </div>
            <button
              onClick={handleCancel}
              className="text-gray-400 hover:text-gray-600 text-2xl font-light"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Notifications Section */}
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-xl">🔔</span>
              Notifications
            </h3>
            <div className="space-y-4 bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Enable Notifications</p>
                  <p className="text-sm text-gray-600">
                    Get browser notifications for rapidly growing trends
                  </p>
                </div>
                <button
                  onClick={() => handleUpdate({ notifications: { enabled: !settings.notifications.enabled, growthThreshold: settings.notifications.growthThreshold } })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.notifications.enabled ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                  role="switch"
                  aria-checked={settings.notifications.enabled}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.notifications.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Growth Alert Threshold
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="10"
                    max="200"
                    step="10"
                    value={settings.notifications.growthThreshold}
                    onChange={(e) =>
                      handleUpdate({
                        notifications: { enabled: settings.notifications.enabled, growthThreshold: parseInt(e.target.value) },
                      })
                    }
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-lg font-semibold text-gray-900 min-w-[80px] text-right">
                    {settings.notifications.growthThreshold}%
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Get notified when trends grow faster than this percentage week-over-week
                </p>
              </div>
            </div>
          </section>

          {/* Preferences Section */}
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-xl">🎯</span>
              Preferences
            </h3>
            <div className="space-y-4 bg-gray-50 rounded-lg p-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Default Sort Order
                </label>
                <select
                  value={settings.preferences.defaultSort}
                  onChange={(e) =>
                    handleUpdate({
                      preferences: {
                        defaultSort: e.target.value as 'growth' | 'usage' | 'score' | 'date',
                        refreshInterval: settings.preferences.refreshInterval,
                      },
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="growth">Growth Rate</option>
                  <option value="usage">Usage Count</option>
                  <option value="score">Trending Score</option>
                  <option value="date">Date Added</option>
                </select>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data Refresh Interval
                </label>
                <select
                  value={settings.preferences.refreshInterval}
                  onChange={(e) =>
                    handleUpdate({
                      preferences: {
                        defaultSort: settings.preferences.defaultSort,
                        refreshInterval: parseInt(e.target.value)
                      },
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value={60}>Every 1 hour</option>
                  <option value={360}>Every 6 hours (recommended)</option>
                  <option value={720}>Every 12 hours</option>
                  <option value={1440}>Every 24 hours</option>
                </select>
              </div>
            </div>
          </section>

          {/* Offline Section */}
          <section>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-xl">💾</span>
              Offline Support
            </h3>
            <div className="space-y-4 bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Enable Offline Mode</p>
                  <p className="text-sm text-gray-600">
                    Cache trend data for offline access
                  </p>
                </div>
                <button
                  onClick={() => handleUpdate({ offline: { enabled: !settings.offline.enabled, cacheTTL: settings.offline.cacheTTL } })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    settings.offline.enabled ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                  role="switch"
                  aria-checked={settings.offline.enabled}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      settings.offline.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cache Duration
                </label>
                <select
                  value={settings.offline.cacheTTL}
                  onChange={(e) =>
                    handleUpdate({
                      offline: { enabled: settings.offline.enabled, cacheTTL: parseInt(e.target.value) },
                    })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                  <option value={60 * 60 * 1000}>1 hour</option>
                  <option value={6 * 60 * 60 * 1000}>6 hours</option>
                  <option value={24 * 60 * 60 * 1000}>24 hours</option>
                  <option value={7 * 24 * 60 * 60 * 1000}>7 days</option>
                </select>
                <p className="text-xs text-gray-500 mt-2">
                  How long to keep cached data when offline
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 sticky bottom-0">
          <div className="flex items-center justify-between">
            <button
              onClick={handleCancel}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!hasChanges}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
