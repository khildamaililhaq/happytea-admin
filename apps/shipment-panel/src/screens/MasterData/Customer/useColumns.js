import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import StatusCell from '@components/StatusCell'
import IsActiveCell from '@components/IsActiveCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama', accessor: 'name' },
      { Header: 'Kode', accessor: 'code' },
      { Header: 'Status', accessor: 'status_display', Cell: StatusCell },
      { Header: 'Aktif', accessor: 'is_active_display', Cell: IsActiveCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
