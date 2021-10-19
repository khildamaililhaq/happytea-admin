import { useMemo } from 'react'

function useDefaultValues() {
  return useMemo(
    () => ({
      brand: '',
      id: '',
      plate_number: '',
      status: '',
      year: '',
    }),
    []
  )
}

export default useDefaultValues
