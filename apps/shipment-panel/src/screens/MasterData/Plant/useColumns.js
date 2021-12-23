import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import StatusCell from './StatusCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Kode', accessor: 'code' },
      { Header: 'Alamat', accessor: 'address' },
      { Header: 'Alias', accessor: 'alias' },
      { Header: 'Petugas', accessor: 'employee.name', disableSortBy: true },
      { Header: 'Aktif', accessor: 'is_active', Cell: StatusCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
