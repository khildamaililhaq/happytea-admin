/* eslint-disable no-unused-vars */

import { useMemo } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const emptyStringToNull = (currentValue, originalValue) => {
  return originalValue === '' ? null : currentValue
}

const AlphaOrNull = yup
  .string()
  .matches(/^[aA-zZ\s]+$/, 'Hanya Alphabet Dan Spasi')
  .transform(emptyStringToNull)
  .nullable(true)

const NumbeOrNull = yup.number().transform(emptyStringToNull).nullable(true)

const StringOrNull = yup.string().transform(emptyStringToNull).nullable(true)

const schema = yup
  .object()
  .shape({
    // name: yup.string().required('tidak boleh kosong!'),
    identity_number: yup.string().required('tidak boleh kosong!'),
    join_date: yup.string().required('tidak boleh kosong!'),
    subdistrict_id: yup.string().required('tidak boleh kosong!'),
    address: yup.string().required('tidak boleh kosong!'),
    birth_place: yup.string().required('tidak boleh kosong!'),
    birth_date: yup.string().required('tidak boleh kosong!'),
    bank_account_name: yup.string().required('tidak boleh kosong!'),
    bank_account_number: yup.string().required('tidak boleh kosong!'),
    // user: yup.object().shape({
    //   name: yup.string().required('tidak boleh kosong!'),
    //   email: yup.string().email('email tidak valid').required('tidak boleh kosong!'),
    //   phone_number: yup.string().required('tidak boleh kosong!'),
    //   imei: yup.string().required('tidak boleh kosong!'),
    // }),
  })
  .required()

function useResolver() {
  return useMemo(() => yupResolver(schema), [])
}

export default useResolver
