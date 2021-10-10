const env = {}

env.MAPBOX_API_ACCESS_TOKEN = process.env.REACT_APP_MAPBOX_API_ACCESS_TOKEN
env.SENTRY_DSN = process.env.REACT_APP_SENTRY_DSN
env.API_HOST = process.env.REACT_APP_API_HOST
env.API_NAMESPACE = process.env.REACT_APP_API_NAMESPACE
env.IS_DEV = process.env.NODE_ENV === 'development'

export default env
