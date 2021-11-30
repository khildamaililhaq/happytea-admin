import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      truck_category: '',
      ptd_allowances: [],
      ptp_allowances: [],
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
