import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama', accessor: 'name' },
      { Header: 'Kode', accessor: 'code' },
      { Header: 'Kelurahan', accessor: 'subdistrict_id' },
      { Header: 'Address', accessor: 'address' },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
