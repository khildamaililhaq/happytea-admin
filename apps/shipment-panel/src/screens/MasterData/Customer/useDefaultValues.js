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
      address: '',
      pic: '',
      plants: [],
    }
    return {
      ...values,
      ...(id ? { id } : {}),
      ...(id ? { users: [] } : {}),
    }
  }, [id])
}

export default useDefaultValues
