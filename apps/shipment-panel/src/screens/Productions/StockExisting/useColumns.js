import { useMemo } from 'react'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Kode', accessor: 'code' },
      { Header: 'Jumlah Tersedia', accessor: 'current_stock_qty' },
      { Header: 'Stok Minimum', accessor: 'stock_minimum' },
      { Header: 'Nominal Tersedia', accessor: 'current_stock_nomine' },
      { Header: 'Status', accessor: 'status' },
    ],
    []
  )
  return columns
}

export default useColumns
