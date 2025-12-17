import { useMemo } from 'react'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nomor', accessor: 'number', disableSortBy: true },
      { Header: 'Tanggal', accessor: 'receipt_date', disableSortBy: true },
      { Header: 'Jumlah', accessor: 'amount_fs', disableSortBy: true },
    ],
    []
  )
  return columns
}

export default useColumns
