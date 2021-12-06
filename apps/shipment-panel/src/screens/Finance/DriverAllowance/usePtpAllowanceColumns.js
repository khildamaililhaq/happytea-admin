/* eslint-disable react/jsx-filename-extension */
import { useMemo } from 'react'
import ActionCell from './ActionCell'
import FieldPlant from './FieldPlant'
import FieldCell from './FieldAllowance'
import FieldPlantDestination from './FieldPlantDestination'

const usePtpAllowancesColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Plant Asal', accessor: 'plant_origin', Cell: FieldPlant },
      { Header: 'Plant Tujuan', accessor: 'plant_destination', Cell: FieldPlantDestination },
      { Header: 'Uang Saku', accessor: 'allowance', Cell: FieldCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default usePtpAllowancesColumns
