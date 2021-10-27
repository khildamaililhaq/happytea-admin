//
import { useMemo } from 'react'

function useData(data) {
  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
      })),
    [data]
  )
}

export default useData
