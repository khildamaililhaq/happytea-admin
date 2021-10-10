import { useMemo } from 'react'

function useDefaultValues() {
  return useMemo(
    () => ({
      code: '',
      destination: '',
      lead_time: '',
      round_trip: '',
      truck_type: '',
      capacity: '',
      regular: '',
      non_regular: '',
    }),
    []
  )
}

export default useDefaultValues
