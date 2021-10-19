import { useMemo } from 'react'

const useDelay = () =>
  useMemo(
    () => async (ms) => {
      return new Promise((resolve) => setTimeout(resolve, ms))
    },
    []
  )

export default useDelay
