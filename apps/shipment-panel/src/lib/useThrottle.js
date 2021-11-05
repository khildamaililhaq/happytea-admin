import { useMemo } from 'react'
import throttle from 'lodash/throttle'

function useThrottle(args = {}) {
  const { timeout = 600 } = args
  return useMemo(() => {
    return throttle((value, cb) => cb(value), timeout)
  }, [timeout])
}

export default useThrottle
