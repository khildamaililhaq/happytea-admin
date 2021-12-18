import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama', accessor: 'name' },
      // { Header: 'Guard', accessor: 'guard_name' },
      // { Header: 'Kelompok', accessor: 'group' },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
