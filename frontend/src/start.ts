import { createStart, createMiddleware } from '@tanstack/react-start'
import * as Sentry from '@sentry/tanstackstart-react'

export const startInstance = createStart(() => {
  return {
    requestMiddleware: [
      createMiddleware().server(Sentry.sentryGlobalServerMiddlewareHandler()),
    ],
  }
})
