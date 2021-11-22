import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      name: '',
      identity_number: '',
      join_date: new Date(),
      subdistrict_id: '',
      address: '',
      birth_place: '',
      birth_date: new Date(),
      bank_account_name: '',
      bank_account_number: '',
      user: {
        name: '',
        email: '',
        phone_number: '',
        password: '',
        imei: '',
      },
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
