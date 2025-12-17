/* eslint-disable no-unused-vars */

import { useMemo } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const emptyStringToNull = (currentValue, originalValue) => {
  return originalValue === '' ? null : currentValue
}

const schema = yup
  .object({
    name: yup.string().required('Wajib Di Isi'),
    code: yup.string().required('Wajib Di Isi'),
    tagline: yup.string().required('Wajib Di Isi'),
  })
  .required()

function useResolver() {
  return useMemo(() => yupResolver(schema), [])
}

export default useResolver
