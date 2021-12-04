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
    // category: yup.string().required('Wajib Di Isi'),
    // engine_number: yup.string().required('Wajib Di Isi'),
    // frame_number: yup.string().required('Wajib Di Isi'),
    // gps_imei: yup.string().required('Wajib Di Isi'),
    // gps_phone_number: yup.string().required('Wajib Di Isi'),
    // lat: yup.string().required('Wajib Di Isi'),
    // long: yup.string().required('Wajib Di Isi'),
    // vin: yup.string().required('Wajib Di Isi'),
  })
  .required()

function useResolver() {
  return useMemo(() => yupResolver(schema), [])
}

export default useResolver
