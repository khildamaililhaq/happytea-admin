import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      vin: '',
      engine_number: '',
      frame_number: '',
      category: '',
      long: '',
      lat: '',
      is_active: false,
      gps_imei: '',
      gps_phone_number: '',
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
