import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama', accessor: 'customer.name' },
      { Header: 'Tanggal', accessor: 'retur_date' },
      { Header: 'Varian', accessor: 'variant' },
      { Header: 'Jumlah', accessor: 'qty' },
      { Header: 'Terpenuhi', accessor: 'deliverd_qty' },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
