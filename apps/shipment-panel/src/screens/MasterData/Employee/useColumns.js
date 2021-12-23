import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import { usePositionEnums } from '@components/PositionField'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { id: 'name', Header: 'Name', accessor: 'name' },
      { Header: 'NIP', accessor: 'nip' },
      { Header: 'HP', accessor: 'phone_number' },
      { Header: 'Email', accessor: 'email' },
      { Header: 'Role', accessor: 'user.role.name', disableSortBy: true },
      {
        Header: 'Jabatan',
        accessor: 'position',
        Cell: ({ value }) => usePositionEnums().toLabel(value),
      },
      { id: '_', Header: '', Cell: ActionCell, disableSortBy: true },
    ],
    []
  )
  return columns
}

export default useColumns
