import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      truck_id: '',
      vin: '',
      code: '',
      category: '',
      bottom_deck_width: '',
      bottom_deck_length: '',
      top_deck_width: '',
      top_deck_length: '',
      deck_height: '',
      capacity: '',
      years: '',
      is_active: false,
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
