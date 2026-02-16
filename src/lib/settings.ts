// Settings management using localStorage
export interface AppSettings {
  notifications: {
    enabled: boolean;
    growthThreshold: number; // percentage threshold for alerts
  };
  preferences: {
    defaultSort: 'growth' | 'usage' | 'score' | 'date';
    refreshInterval: number; // in minutes
  };
  offline: {
    enabled: boolean;
    cacheTTL: number; // time to live in milliseconds
  };
}

const DEFAULT_SETTINGS: AppSettings = {
  notifications: {
    enabled: true,
    growthThreshold: 50,
  },
  preferences: {
    defaultSort: 'growth',
    refreshInterval: 360, // 6 hours
  },
  offline: {
    enabled: true,
    cacheTTL: 24 * 60 * 60 * 1000, // 24 hours
  },
};

const SETTINGS_KEY = 'tiktok-trend-decoder-settings';

export const loadSettings = (): AppSettings => {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;

  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
    }
  } catch (error) {
    console.error('Error loading settings:', error);
  }

  return DEFAULT_SETTINGS;
};

export const saveSettings = (settings: AppSettings): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
};

export const updateSettings = (updates: Partial<AppSettings>): AppSettings => {
  const current = loadSettings();
  const newSettings = {
    notifications: { ...current.notifications, ...updates.notifications },
    preferences: { ...current.preferences, ...updates.preferences },
    offline: { ...current.offline, ...updates.offline },
  };
  saveSettings(newSettings);
  return newSettings;
};
