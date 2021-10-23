const env = {}

env.MAPBOX_API_ACCESS_TOKEN = process.env.REACT_APP_MAPBOX_API_ACCESS_TOKEN
env.SENTRY_DSN = process.env.REACT_APP_SENTRY_DSN
env.API_HOST = process.env.REACT_APP_API_HOST
env.MIRAGE_HOST = process.env.REACT_APP_MIRAGE_HOST
env.API_NAMESPACE = process.env.REACT_APP_API_NAMESPACE
env.CLIENT_SECRET = process.env.REACT_APP_CLIENT_SECRET
env.CLIENT_ID = process.env.REACT_APP_CLIENT_ID

// dev
env.DISABLE_API_MOCK = `${process.env.REACT_APP_DISABLE_API_MOCK}`.toLowerCase() === 'true'
env.EXAMPLE_ACCESS_TOKEN = process.env.REACT_APP_EXAMPLE_ACCESS_TOKEN
env.EXAMPLE_REFRESH_TOKEN = process.env.REACT_APP_EXAMPLE_REFRESH_TOKEN

env.IS_DEV = process.env.NODE_ENV === 'development'

export default env
