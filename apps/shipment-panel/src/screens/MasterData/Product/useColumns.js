import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import IsActiveCell from '@components/IsActiveCell'
// import SwitchCell from './SwitchCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Kode', accessor: 'code' },
      { Header: 'Jumlah Terjual', accessor: 'total_lading_loaded' },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
