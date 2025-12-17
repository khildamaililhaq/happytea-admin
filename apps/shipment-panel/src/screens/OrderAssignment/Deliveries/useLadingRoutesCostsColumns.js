/* eslint-disable react/jsx-filename-extension */
import { useMemo } from 'react'
// import ActionCell from './ActionCell'
import FieldPlant from './FieldText'
import FieldCell from './FieldAllowance'

const useLadingRoutesCostsColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama', accessor: 'name', Cell: FieldPlant },
      { Header: 'Varian', accessor: 'variant', Cell: FieldPlant },
      { Header: 'Rencana', accessor: 'qty', Cell: FieldPlant },
      { Header: 'Terkirim', accessor: 'qty', Cell: FieldCell },
    ],
    []
  )
  return columns
}

export default useLadingRoutesCostsColumns
