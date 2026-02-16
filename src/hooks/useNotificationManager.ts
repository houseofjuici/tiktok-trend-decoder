import { requestNotificationPermission, sendNotification } from '@/lib/notifications';
import { loadSettings } from '@/lib/settings';
import { Trend } from '@/types';

interface NotificationManagerOptions {
  enabled: boolean;
  onNotificationClick?: (trendId: string) => void;
}

// Track notified trends to avoid duplicate notifications
const notifiedTrends = new Set<string>();

export const useNotificationManager = (
  options: NotificationManagerOptions = { enabled: true }
) => {
  const checkAndNotify = (trends: Trend[]) => {
    if (!options.enabled) return;

    const settings = loadSettings();

    if (!settings.notifications.enabled) return;

    trends.forEach((trend) => {
      // Skip if already notified
      if (notifiedTrends.has(trend.id)) return;

      // Check if trend meets growth threshold
      if (trend.growthRate >= settings.notifications.growthThreshold) {
        sendNotification(
          `🚨 ${trend.name} is growing fast!`,
          {
            body: `Growth rate: +${trend.growthRate.toFixed(1)}% WoW\nUsage: ${trend.usageCount.toLocaleString()} videos`,
            icon: '/favicon.ico',
            tag: trend.id,
            requireInteraction: false,
            data: { trendId: trend.id },
          },
          (trendId: string) => {
            if (options.onNotificationClick) {
              options.onNotificationClick(trendId);
            }
          }
        );

        // Mark as notified
        notifiedTrends.add(trend.id);
      }
    });
  };

  const clearNotificationHistory = () => {
    notifiedTrends.clear();
  };

  // Request permission on mount
  if (typeof window !== 'undefined' && 'Notification' in window) {
    requestNotificationPermission();
  }

  return {
    checkAndNotify,
    clearNotificationHistory,
  };
};
