import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(
    () => () => {
      const values = {
        name: '',
        join_date: '',
        nip: '',
        position: '',
        email: '',
        phone_number: '',
        identity_number: '',
        subdistrict_id: '',
        address: '',
        birth_place: '',
        birth_date: '',
        bank_account_name: '',
        bank_account_number: '',
        vaccine_status: '',
        marital_status: '',
        religion: '',
        gender: '',
        photo: '',
        has_user: false,
        user: {
          id: '',
          name: '',
          email: '',
          phone_number: '',
          role_id: '',
          password: '',
        },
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
