import { useMemo } from 'react'

function useMapToDefault(defaultValues) {
  return useMemo(
    () => (_data) => {
      let data = defaultValues
      data = Object.entries(data)
      data = data?.map(([key, value]) => [key, _data?.[key] ?? value])
      data = Object.fromEntries(data)
      return data
    },
    [defaultValues]
  )
}

export default useMapToDefault
