import { render } from 'react-dom'
import * as Sentry from '@sentry/react'
import { Integrations } from '@sentry/tracing'
import env from '@config/env'

import App from './App'
// import test from './test'

// test()

Sentry.init({
  dsn: env.SENTRY_DSN,
  integrations: [new Integrations.BrowserTracing()],
  tracesSampleRate: 1.0,
})

const CONTAINER = document.getElementById('root')

render(<App />, CONTAINER)
