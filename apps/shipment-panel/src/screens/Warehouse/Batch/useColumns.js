import { useMemo } from 'react'
import ActionCell from './ActionIndex'
import ExpandCell from './ExpandCell'
// import AssignmentButton from './AssignmentButton'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { id: '_expand', Header: '', Cell: ExpandCell },
      { Header: 'Nomor', accessor: 'number' },
      { Header: 'Tanggal', accessor: 'batch_date' },
      { Header: 'Produk', accessor: 'product_variant.product.name' },
      { Header: 'Varian', accessor: 'product_variant.cup.name' },
      { Header: 'Plant', accessor: 'plant.name' },
      { Header: 'Rencana', accessor: 'qty' },
      { Header: 'Realisasi', accessor: 'realization_qty' },
      // { Header: 'Mulai', accessor: 'start_at' },
      // { Header: 'Selesai', accessor: 'finished_at' },
      { Header: 'Kadaluarsa', accessor: 'expired_date' },
      // { id: '_1', Header: '', Cell: AssignmentButton },
      { id: '_2', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
