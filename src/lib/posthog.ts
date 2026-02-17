// PostHog Analytics Configuration for TikTok Trend Decoder

declare global {
  interface Window {
    posthog?: any
    __PH_NO_COOKIE_CONSENT?: boolean
    doNotTrack?: string
  }
}

let isInitialized = false

export const initPostHog = () => {
  if (typeof window === 'undefined' || isInitialized) return

  // Check for DNT (Do Not Track)
  const doNotTrack = navigator.doNotTrack === '1' || window.doNotTrack === '1'

  // Initialize PostHog
  if (process.env.NEXT_PUBLIC_POSTHOG_KEY && !doNotTrack) {
    import('posthog-js').then((module) => {
      const posthog = module.default

      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com',
        capture_pageview: true,
        capture_pageleave: true,
        autocapture: false,
        disable_persistence: false,
        disable_session_recording: false,
        loaded: (ph: any) => {
          const consent = localStorage.getItem('cookie_consent')
          if (consent === 'declined') {
            ph.opt_out_capturing()
          }
        },
      })

      window.posthog = posthog
      isInitialized = true

      trackPWAInstall()
    })
  }
}

const trackPWAInstall = () => {
  if (typeof window === 'undefined') return

  window.addEventListener('appinstalled', () => {
    if (window.posthog) {
      window.posthog.capture('pwa_installed', {
        app: 'tiktok-trend-decoder',
        method: 'pwa',
        userAgent: navigator.userAgent,
      })
    }
  })

  window.addEventListener('beforeinstallprompt', () => {
    if (window.posthog) {
      window.posthog.capture('pwa_install_prompt_shown', {
        app: 'tiktok-trend-decoder',
      })
    }
  })
}

export const trackEvent = (event: string, properties: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && window.posthog) {
    window.posthog.capture(event, {
      ...properties,
      app: 'tiktok-trend-decoder',
      timestamp: new Date().toISOString(),
    })
  }
}

export const trackTrendAnalyzed = (tiktokUrl: string) => {
  trackEvent('trend_analyzed', {
    source_url: tiktokUrl,
  })
}

export const trackTrendDecoded = (trendName: string, category: string) => {
  trackEvent('trend_decoded', {
    trend_name: trendName,
    category: category,
  })
}

export const trackTrendSaved = (trendId: string) => {
  trackEvent('trend_saved', {
    trend_id: trendId,
  })
}

export const trackTrendShared = (trendId: string, platform: string) => {
  trackEvent('trend_shared', {
    trend_id: trendId,
    platform: platform,
  })
}

export const trackTrendExported = (exportType: string, trendCount: number) => {
  trackEvent('trend_exported', {
    export_type: exportType,
    trend_count: trendCount,
  })
}

export const trackCategoryFiltered = (category: string) => {
  trackEvent('category_filtered', {
    category: category,
  })
}

export const trackAlertCreated = (trendId: string) => {
  trackEvent('alert_created', {
    trend_id: trendId,
  })
}

export const trackSettingsChange = (setting: string, value: any) => {
  trackEvent('settings_changed', {
    setting,
    value_type: typeof value,
  })
}

export const trackPremiumUpgrade = (plan: string, price: number) => {
  trackEvent('premium_upgraded', {
    plan,
    price_usd: price,
    payment_method: 'stripe',
  })
}

export const identifyUser = (userId: string, traits?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.posthog) {
    window.posthog.identify(userId, {
      app: 'tiktok-trend-decoder',
      ...traits,
    })
  }
}

export const resetUser = () => {
  if (typeof window !== 'undefined' && window.posthog) {
    window.posthog.reset()
  }
}

export const usePostHog = () => {
  return {
    track: trackEvent,
    identify: identifyUser,
    reset: resetUser,
    trackTrendAnalyzed,
    trackTrendDecoded,
    trackTrendSaved,
    trackTrendShared,
    trackTrendExported,
    trackCategoryFiltered,
    trackAlertCreated,
    trackSettingsChange,
    trackPremiumUpgrade,
  }
}
