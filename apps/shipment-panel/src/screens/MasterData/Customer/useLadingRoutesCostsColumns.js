/* eslint-disable react/jsx-filename-extension */
import { useMemo } from 'react'
// import ActionCell from './ActionCell'
import FieldPlant from './FieldPlant'
import FieldCell from './FieldAllowance'

const useLadingRoutesCostsColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Varian', accessor: 'label', Cell: FieldPlant },
      { Header: 'Harga', accessor: 'price', Cell: FieldCell },
    ],
    []
  )
  return columns
}

export default useLadingRoutesCostsColumns
