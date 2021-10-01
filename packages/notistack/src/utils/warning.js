const __DEV__ = process.env.NODE_ENV !== 'production'

export default (message) => {
  if (!__DEV__) return

  if (typeof console !== 'undefined') {
    // eslint-disable-next-line no-console
    console.error(message)
  }
  try {
    throw new Error(message)
  } catch (x) {
    //
  }
}
