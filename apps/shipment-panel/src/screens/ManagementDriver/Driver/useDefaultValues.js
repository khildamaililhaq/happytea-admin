import { useMemo } from 'react'
import { useParams } from 'react-router-dom'

function useDefaultValues() {
  const params = useParams()
  const id = params?.id ?? false

  return useMemo(() => {
    const values = {
      name: '',
      identity_number: '',
      join_date: '',
      subdistrict_id: '',
      address: '',
      birth_place: '',
      birth_date: '',
      bank_account_name: '',
      bank_account_number: '',
      'user.name': '',
      'user.email': '',
      'user.phone_number': '',
      'user.imei': '',
      vaccine_status: '',
      marital_status: '',
      religion: '',
      tms_active: false,
      email_tms: '',
      username_tms: '',
      password_tms: '',
      photo: '',
      driving_license_image: '',
      vaccine_card_image: '',
    }
    return {
      ...values,
      ...(id ? { id } : {}),
    }
  }, [id])
}

export default useDefaultValues
