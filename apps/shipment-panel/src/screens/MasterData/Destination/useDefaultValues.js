import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      name: '',
      code: '',
      subdistrict_id: '',
      employee_id: '',
      customer_id: '',
      long: '',
      lat: '',
      address: '',
      is_active: false,
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
