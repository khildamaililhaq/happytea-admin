import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import IsActiveCell from '@components/IsActiveCell'
// import SwitchCell from './SwitchCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Kode', accessor: 'code' },
      { Header: 'Kategori', accessor: 'category' },
      { Header: 'Jumlah Termuat', accessor: 'total_lading_loaded' },
      { Header: 'Jumlah Dalam Shipment', accessor: 'total_lading_on_shipment' },
      { Header: 'Status', accessor: 'is_active_display', Cell: IsActiveCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
