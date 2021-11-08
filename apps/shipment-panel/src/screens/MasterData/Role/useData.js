//
import { useMemo } from 'react'

function useData(data) {
  return useMemo(
    () =>
      (data ?? [])?.map((datum) => {
        const value = {
          ...datum,
        }
        return value
      }),
    [data]
  )
}

export default useData
