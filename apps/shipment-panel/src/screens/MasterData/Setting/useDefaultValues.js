import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      bonus_count: 0,
      bonus_minimum_order: 0,
      default_bonus_id: 1,
      pick_time_interval: 0,
      min_pick_time: 0,
      max_pick_time: 0,
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
