import { useMemo } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import * as validator from '@lib/validator'

const schema = {
  name: yup.string().required('Wajib Di Isi'),
  email: validator.email,
  phone_number: validator.phone_number,
  join_date: validator.join_date,
  identity_number: validator.identity_number,
  nip: yup.string().required('Wajib Di Isi'),
  subdistrict_id: yup.string().required('Cari Dan Pilih Satu'),
  address: yup.string().required('Wajib Di Isi'),
  birth_place: yup.string().required('Wajib Di Isi'),
  birth_date: validator.birth_date,
  bank_account_name: yup.string().required('Wajib Di Isi'),
  bank_account_number: yup.string().required('Wajib Di Isi'),
  user: yup.object().shape({
    role_id: yup.string(),
    password: yup.string(),
  }),
  has_user: yup.boolean(),
}

function useResolver() {
  return useMemo(
    () => () => {
      return yupResolver(yup.object(schema).required())
    },
    []
  )
}

export { schema }
export default useResolver
