import { useMemo } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
// import * as validator from '@lib/validator'

const schema = {
  name: yup.string().required('Wajib Di Isi').nullable(),
  // email: validator.email,
  // phone_number: validator.phone_number,
  // date_of_join: validator.join_date,
  // identity_number: validator.identity_number,
  // nip: yup.string().required('Wajib Di Isi').nullable(),
  // subdistrict_id: yup.string().required('Cari Dan Pilih Satu').nullable(),
  // address: yup.string().required('Wajib Di Isi').nullable(),
  // birth_place: yup.string().required('Wajib Di Isi').nullable(),
  // date_of_birth: validator.birth_date,
  // bank_account_name: yup.string().required('Wajib Di Isi').nullable(),
  // bank_account_number: yup.string().required('Wajib Di Isi').nullable(),
  // user: yup
  //   .object()
  //   .shape({
  //     role_id: yup.string().nullable(),
  //     password: yup.string().nullable(),
  //   })
  //   .nullable(),
  // has_user: yup.boolean().nullable(),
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
