/* eslint-disable react/jsx-filename-extension */
import { useMemo } from 'react'
import ActionCell from './ActionCell'
import FieldPlant from './FieldPlant'
import FieldCell from './FieldAllowance'

const useLadingRoutesCostsColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Material', accessor: 'material', Cell: FieldPlant },
      { Header: 'Jumlah', accessor: 'qty', Cell: FieldCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useLadingRoutesCostsColumns
