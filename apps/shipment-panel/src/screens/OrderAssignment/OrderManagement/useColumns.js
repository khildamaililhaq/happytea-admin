import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import ExpandCell from './ExpandCell'
import AssignmentButton from './AssignmentButton'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { id: '_expand', Header: '', Cell: ExpandCell },
      { Header: 'Tanggal Order', accessor: 'order_date' },
      { Header: 'Nama Customer', accessor: 'customer_name' },
      { Header: 'Tujuan', accessor: 'destination_name' },
      { Header: 'Total Order', accessor: 'total_estimation_qty' },
      { Header: 'Total Realisasi', accessor: 'total_realization_qty' },
      { Header: 'Total Unfill', accessor: 'total_unfill_qty' },
      { id: '_1', Header: '', Cell: AssignmentButton },
      { id: '_2', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
