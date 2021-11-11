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
  .object({
    name: yup.string().required('Wajib Di Isi'),
    code: yup.string().required('Wajib Di Isi'),
    address: yup.string().required('Wajib Di Isi'),
    user_id: yup.string().required('Wajib Di Isi'),
    customer_id: yup.string().required('Wajib Di Isi'),
    subdistrict_id: yup.string().required('Wajib Di Isi'),
    long: yup.string().required('Lakukan pin lokasi!'),
    lat: yup.string().required('Lakukan pin lokasi!'),
  })
  .required()

function useResolver() {
  return useMemo(() => yupResolver(schema), [])
}

export default useResolver
