import { useMemo } from 'react'
import ActionCell from './ActionIndex'
import ExpandCell from './ExpandCell'
// import AssignmentButton from './AssignmentButton'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { id: '_expand', Header: '', Cell: ExpandCell },
      { Header: 'Nomor', accessor: 'number' },
      { Header: 'Waktu Pengiriman', accessor: 'delivery_time' },
      { Header: 'Customer', accessor: 'customer.name' },
      { Header: 'Plant', accessor: 'plant.name' },
      { Header: 'Status', accessor: 'status_label' },
      { Header: 'Metode', accessor: 'delivery_category_label]' },
      { Header: 'Jumlah', accessor: 'qty' },
      { Header: 'Realisasi', accessor: 'fulfilled_qty' },
      // { id: '_1', Header: '', Cell: AssignmentButton },
      { id: '_2', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
