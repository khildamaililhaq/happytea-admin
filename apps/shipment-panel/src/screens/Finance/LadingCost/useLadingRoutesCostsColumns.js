/* eslint-disable react/jsx-filename-extension */
import { useMemo } from 'react'
import ActionCell from './ActionCell'
import FieldPlant from './FieldPlant'
import FieldCell from './FieldAllowance'
import FieldDestination from './FieldDestination'

const useLadingRoutesCostsColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Plant', accessor: 'plant', Cell: FieldPlant },
      { Header: 'Tujuan', accessor: 'destination', Cell: FieldDestination },
      { Header: 'Biaya', accessor: 'cost', Cell: FieldCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useLadingRoutesCostsColumns
