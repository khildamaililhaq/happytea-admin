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

const conditionalRequired = yup.string().when('form_type', {
  is: (value) => value === 'create_new_driver',
  then: yup.string().required('tidak boleh kosong!'),
})

const schema = yup
  .object({
    name: conditionalRequired,
    identity_number: conditionalRequired,
    join_date: conditionalRequired,
    subdistrict_id: conditionalRequired,
    address: conditionalRequired,
    birth_place: conditionalRequired,
    birth_date: conditionalRequired,
    bank_account_name: conditionalRequired,
    bank_account_number: conditionalRequired,
    // user: yup.object().shape({
    //   name: conditionalRequired,
    //   email: conditionalRequired,
    //   phone_number: conditionalRequired,
    //   imei: conditionalRequired
    // }),
  })
  .required()

function useResolver() {
  return useMemo(() => yupResolver(schema), [])
}

export default useResolver
