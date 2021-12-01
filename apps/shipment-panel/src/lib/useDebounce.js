import { useMemo } from 'react'
import debounce from 'lodash/debounce'

function useDebounce(args = {}) {
  const { timeout = 600 } = args
  return useMemo(() => {
    return debounce((value, cb) => cb(value), timeout)
  }, [timeout])
}

export default useDebounce
