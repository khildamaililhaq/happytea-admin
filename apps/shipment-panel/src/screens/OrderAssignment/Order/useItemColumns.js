import { useMemo } from 'react'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Kategori', accessor: 'category', disableSortBy: true },
      { Header: 'Varian', accessor: 'variant', disableSortBy: true },
      { Header: 'Jumlah', accessor: 'qty', disableSortBy: true },
      { Header: 'Harga', accessor: 'price', disableSortBy: true },
      { Header: 'Total', accessor: 'total', disableSortBy: true },
    ],
    []
  )
  return columns
}

export default useColumns
