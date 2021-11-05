import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama', accessor: 'name' },
      { Header: 'Kode', accessor: 'code' },
      { Header: 'Alamat', accessor: 'subdistricts.name' },
      { Header: 'Alamat Lengkap', accessor: 'address' },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
