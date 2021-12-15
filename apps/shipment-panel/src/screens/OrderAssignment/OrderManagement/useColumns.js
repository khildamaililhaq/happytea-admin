import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import ExpandCell from './ExpandCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { id: '_expand', Header: '', Cell: ExpandCell, disableSortBy: true },
      { id: 'order_date', Header: 'Tanggal Order', accessor: 'order_date' },
      {
        id: 'customer.name',
        Header: 'Nama Customer',
        accessor: 'customer_name',
        disableSortBy: true,
      },
      { Header: 'Tujuan', accessor: 'destination_name', disableSortBy: true },
      { Header: 'Total Order', accessor: 'total_estimation_qty', disableSortBy: true },
      { Header: 'Total Realisasi', accessor: 'total_realization_qty', disableSortBy: true },
      { Header: 'Total Unfill', accessor: 'total_unfill_qty', disableSortBy: true },
      { id: '_', Header: '', Cell: ActionCell, disableSortBy: true },
    ],
    []
  )
  return columns
}

export default useColumns
