import { useMemo } from 'react'

function useDefaultValues() {
  return useMemo(
    () => ({
      name: '',
      nik: '',
      phone: '',
      address: '',
      bank: '',
      bank_account: '',
      avatar: '',
    }),
    []
  )
}

export default useDefaultValues
