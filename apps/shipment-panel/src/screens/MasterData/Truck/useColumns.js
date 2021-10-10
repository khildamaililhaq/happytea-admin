import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import StatusCell from '@components/StatusCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nomor Polisi', accessor: 'plate_number' },
      { Header: 'Merk', accessor: 'brand' },
      { Header: 'Tahun', accessor: 'year' },
      { Header: 'Status', accessor: 'status_display', Cell: StatusCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
