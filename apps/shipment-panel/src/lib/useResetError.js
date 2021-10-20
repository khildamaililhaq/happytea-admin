import { useEffect } from 'react'

function useResetError(error, reset, timeout = 2400) {
  useEffect(() => {
    let active = true
    if (error) {
      setTimeout(() => {
        if (active) {
          reset()
        }
      }, timeout)
    }
    return () => {
      active = false
    }
  }, [error, reset, timeout])
}

export default useResetError
