/* eslint-disable react/jsx-filename-extension */
import { useMemo } from 'react'
import ActionCell from './ActionCell'
import FieldPlant from './FieldPlant'
import FieldCell from './FieldAllowance'
import FieldPrice from './FieldPrice'


const useLadingRoutesCostsColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Material', accessor: 'material', Cell: FieldPlant },
      { Header: 'Jumlah', accessor: 'qty', Cell: FieldCell },
      { Header: 'Harga', accessor: 'total_price', Cell: FieldPrice },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useLadingRoutesCostsColumns
