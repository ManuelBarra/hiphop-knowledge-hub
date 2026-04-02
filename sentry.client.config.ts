import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Sample 10% of transactions in production (adjust as needed)
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,

  // Sample 100% of errors
  sampleRate: 1.0,

  // Show source maps in dev, hide in production (handled by Sentry CI)
  debug: false,

  // Ignore known non-actionable errors
  ignoreErrors: [
    'ResizeObserver loop limit exceeded',
    'Non-Error promise rejection captured',
    /^AbortError/,
    /^ChunkLoadError/,
  ],

  // Breadcrumb filtering — strip sensitive data
  beforeBreadcrumb(breadcrumb) {
    if (breadcrumb.category === 'fetch') {
      // Don't log full URLs with potential tokens in query strings
      if (breadcrumb.data?.url?.includes('token=')) {
        breadcrumb.data.url = breadcrumb.data.url.split('?')[0] + '?[redacted]'
      }
    }
    return breadcrumb
  },

  // Strip sensitive data from events
  beforeSend(event) {
    // Remove passwords from form data if they appear in breadcrumbs
    if (event.request?.data) {
      const data = event.request.data as Record<string, unknown>
      if ('password' in data) data.password = '[redacted]'
      if ('token' in data) data.token = '[redacted]'
    }
    return event
  },
})
