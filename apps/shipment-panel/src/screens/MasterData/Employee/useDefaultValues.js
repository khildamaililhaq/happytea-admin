import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      name: '',
      join_date: '',
      nip: '',
      position: '',
      identity_number: '',
      subdistrict_id: '',
      address: '',
      birth_place: '',
      birth_date: '',
      bank_account_name: '',
      bank_account_number: '',
      pic: '',
      'user.id': '',
      'user.name': '',
      'user.email': '',
      'user.phone_number': '',
      'user.role_id': '',
      'user.password': '',
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
