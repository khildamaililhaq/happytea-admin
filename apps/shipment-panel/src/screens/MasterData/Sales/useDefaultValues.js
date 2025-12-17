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
        nip: '',
        position: '',
        email: '',
        phone_number: '',
        identity_number: '',
        subdistrict_id: '',
        address: '',
        birthplace: '',
        date_of_birth: '',
        bank_name: '',
        bank_number: '',
        vaccine_status: '',
        marital_status: '',
        gender: '',
        photo: '',
        has_user: false,
        role_id: '',
        password: '',
        salary: 0,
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
