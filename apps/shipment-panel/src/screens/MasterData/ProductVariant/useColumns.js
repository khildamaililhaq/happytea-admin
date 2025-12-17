import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Produk', accessor: 'product.name', disableSortBy: true },
      { Header: 'Variant', accessor: 'cup.name', disableSortBy: true },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
