import * as Sentry from "@sentry/nextjs"

const SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN
const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'tiktok-trend-decoder'

Sentry.init({
  dsn: SENTRY_DSN,

  environment: process.env.NODE_ENV,

  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,

  integrations: [
    Sentry.httpIntegration({ tracing: true }),
    Sentry.expressIntegration(),
  ],

  beforeSend(event, hint) {
    if (process.env.NODE_ENV === 'development') {
      return null
    }

    const error = hint.originalException

    if (error?.statusCode === 404) {
      return null
    }

    return event
  },

  initialScope: {
    tags: {
      app: APP_NAME,
      runtime: 'node',
    },
  },

  release: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
})
