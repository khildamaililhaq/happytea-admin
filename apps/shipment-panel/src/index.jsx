import { render } from 'react-dom'
import * as Sentry from '@sentry/react'
import { Integrations } from '@sentry/tracing'
import env from '@config/env'
import disableEmotionWarnings from '@lib/disableEmotionWarnings'
import App from '@root/App'
// import mock from '@root/mock'

function Prepare() {
  if (env?.IS_DEV) {
    // if (!env?.DISABLE_API_MOCK) mock(env)
    disableEmotionWarnings(env)
  }

  if (!env?.IS_DEV) {
    Sentry.init({
      dsn: env?.SENTRY_DSN ?? null,
      integrations: [new Integrations.BrowserTracing()],
      tracesSampleRate: 1.0,
      ignoreErrors: [],
    })
  }

  return Promise.resolve()
}

const CONTAINER = document.getElementById('root')

Prepare().then(() => render(<App />, CONTAINER))
