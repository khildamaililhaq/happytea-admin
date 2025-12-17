import { useMemo } from 'react'
import ActionCell from './Action'
import StatusCell from './StatusCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nomor', accessor: 'number', disableSortBy: true },
      { Header: 'Tanggal', accessor: 'transaction_date', disableSortBy: true },
      { Header: 'Plant', accessor: 'plant.name', disableSortBy: true },
      { Header: 'Aktif', accessor: 'is_active', Cell: StatusCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
