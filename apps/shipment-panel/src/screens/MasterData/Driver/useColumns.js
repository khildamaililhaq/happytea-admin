import { useMemo } from 'react'

import NameCell from '@components/NameCell'
import StatusCell from '@components/StatusCell'
import ActionCell from '@components/ActionCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      {
        Header: 'Nama',
        accessor: 'name',
        Cell: NameCell,
      },
      {
        Header: 'NIK',
        accessor: 'nik',
      },
      { Header: 'HP', accessor: 'phone' },
      { Header: 'Alamat', accessor: 'address' },
      { Header: 'Bank', accessor: 'bank' },
      { Header: 'Rekening', accessor: 'bank_account' },
      { Header: 'Status', accessor: 'status_display', Cell: StatusCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
