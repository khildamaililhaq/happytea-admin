import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()

  return useMemo(() => {
    const values = {
      name: '',
      code: '',
      status: '',
      is_active: '',
    }
    return {
      ...values,
      ...(params?.id ? { id: '' } : {}),
    }
  }, [params])
}

export default useDefaultValues
