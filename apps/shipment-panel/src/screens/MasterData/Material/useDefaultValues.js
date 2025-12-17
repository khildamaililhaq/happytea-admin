import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      name: '',
      code: '',
      stock_minimum: 0,
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
