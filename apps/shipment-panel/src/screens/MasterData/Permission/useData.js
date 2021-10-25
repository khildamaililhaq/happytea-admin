import { useMemo } from 'react'

function useData(data) {
  // const theme = useTheme()
  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
      })),
    [data]
  )
}

export default useData
