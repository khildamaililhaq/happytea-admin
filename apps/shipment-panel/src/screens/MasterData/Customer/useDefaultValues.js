import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(
    () => () => {
      const values = {
        name: '',
        date_of_join: '',
        customer_category: '',
        address: '',
        referral_code: '',
        phone_number: '',
        photo: '',
        has_user: false,
      }
      return {
        ...values,
        ...(id ? { id } : {}),
      }
    },
    [id]
  )
}

export default useDefaultValues
