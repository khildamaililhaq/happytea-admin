import { useMemo } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup
  .object({
    name: yup.string().required('Wajib Di Isi'),
    code: yup.string().required('Wajib Di Isi'),
    address: yup.string().required('Wajib Di Isi'),
    employee_id: yup.string().required('Wajib Di Isi'),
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
