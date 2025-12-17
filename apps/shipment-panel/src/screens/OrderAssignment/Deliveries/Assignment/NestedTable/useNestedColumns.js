import { useMemo } from 'react'

const useNestedColums = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama', accessor: 'customer.name' },
      { Header: 'Variant', accessor: 'variant' },
      { Header: 'Sisa', accessor: 'remain' },
      { Header: 'Alokasi', accessor: 'qty' },
      { id: '_', Header: '', accessor: 'status' },
    ],
    []
  )
  return columns
}

export default useNestedColums
