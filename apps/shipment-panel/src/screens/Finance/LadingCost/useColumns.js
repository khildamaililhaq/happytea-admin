import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama Muatan', accessor: 'lading_name' },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
