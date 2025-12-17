import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import { enums } from '@api'
import { labelling } from '@components/SelectField'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { id: 'name', Header: 'Name', accessor: 'name' },
      { Header: 'KTP', accessor: 'identity_number' },
      { Header: 'HP', accessor: 'phone_number' },
      { Header: 'Plant', accessor: 'plant.name' },
      { Header: 'Role', accessor: 'role.name', disableSortBy: true },
      {
        Header: 'Jabatan',
        accessor: 'position',
        Cell: ({ value }) => labelling(enums.employee_positions, value),
      },
      { id: '_', Header: '', Cell: ActionCell, disableSortBy: true },
    ],
    []
  )
  return columns
}

export default useColumns
