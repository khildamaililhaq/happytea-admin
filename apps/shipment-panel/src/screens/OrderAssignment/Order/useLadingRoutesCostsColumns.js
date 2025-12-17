/* eslint-disable react/jsx-filename-extension */
import { useMemo } from 'react'
import ActionCell from './ActionCell'
import FieldPlant from './FieldPlant'
import FieldCell from './FieldAllowance'
import FieldDestination from './FieldDestination'
import FieldPrice from './FieldPrice'

const useLadingRoutesCostsColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Varian', accessor: 'product_variant_id', Cell: FieldPlant },
      { Header: 'kategori', accessor: 'category', Cell: FieldDestination },
      { Header: 'Harga Satuan', accessor: 'price', Cell: FieldPrice },
      { Header: 'Jumlah', accessor: 'qty', Cell: FieldCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useLadingRoutesCostsColumns
