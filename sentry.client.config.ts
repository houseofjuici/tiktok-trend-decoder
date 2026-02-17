import * as Sentry from "@sentry/nextjs"

const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN
const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'tiktok-trend-decoder'

Sentry.init({
  dsn: SENTRY_DSN,

  environment: process.env.NODE_ENV,

  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,

  replaysSessionSampleRate: 0.01,
  replaysOnErrorSampleRate: 1.0,

  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration({
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],

  beforeSend(event, hint) {
    if (process.env.NODE_ENV === 'development') {
      return null
    }

    if (event.exception) {
      const error = hint.originalException as any

      if (error?.message?.includes('ResizeObserver')) {
        return null
      }

      if (error?.message?.includes('Network request failed')) {
        const isUserOffline = !navigator.onLine
        if (isUserOffline) {
          return null
        }
      }
    }

    return event
  },

  beforeBreadcrumb(crumb) {
    if (crumb.category === 'xhr' && crumb.data?.url?.includes('/api/')) {
      delete crumb.data.requestBody
      delete crumb.data.responseBody
    }
    return crumb
  },

  initialScope: {
    tags: {
      app: APP_NAME,
    },
  },

  release: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
})
