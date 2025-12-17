import { useMemo } from 'react'
import ActionCell from './ActionIndex'
import ExpandCell from './ExpandCell'
// import AssignmentButton from './AssignmentButton'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { id: '_expand', Header: '', Cell: ExpandCell },
      { Header: 'Nomor', accessor: 'number' },
      { Header: 'Kurir', accessor: 'user.name' },
      { Header: 'Tanggal', accessor: 'delivery_date' },
      { Header: 'Berangkat', accessor: 'start_time' },
      { Header: 'Selesai', accessor: 'finish_time' },
      { Header: 'Jumlah', accessor: 'qty' },
      { Header: 'Realisasi', accessor: 'delivered_qty' },
      // { id: '_1', Header: '', Cell: AssignmentButton },
      { id: '_2', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
