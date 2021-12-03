import { useMemo } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup
  .object()
  .shape({
    identity_number: yup.string().required('tidak boleh kosong!'),
    join_date: yup.string().required('tidak boleh kosong!'),
    subdistrict_id: yup.string().required('tidak boleh kosong!'),
    address: yup.string().required('tidak boleh kosong!'),
    birth_place: yup.string().required('tidak boleh kosong!'),
    birth_date: yup.string().required('tidak boleh kosong!'),
    bank_account_name: yup.string().required('tidak boleh kosong!'),
    bank_account_number: yup.string().required('tidak boleh kosong!'),
    vaccine_status: yup.string().required('tidak boleh kosong!'),
    marital_status: yup.string().required('tidak boleh kosong!'),
    religion: yup.string().required('tidak boleh kosong!'),
    //
    user: yup.object().shape({
      name: yup.string().required('tidak boleh kosong!'),
      email: yup.string().required('tidak boleh kosong!'),
      phone_number: yup.string().required('tidak boleh kosong!'),
    }),
    //
    tms_active: yup.boolean(),
    email_tms: yup.string(),
    username_tms: yup.string(),
    password_tms: yup.string(),
  })
  .required()

function useResolver() {
  return useMemo(() => yupResolver(schema), [])
}

export default useResolver
