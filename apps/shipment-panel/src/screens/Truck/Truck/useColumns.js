/* eslint-disable no-unused-vars */
import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import IsActiveCell from '@components/IsActiveCell'
import { useTruckCategoriesEnums } from './TruckCategoriesField'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nomor Polisi', accessor: 'vin' },
      { Header: 'Nomor Mesin', accessor: 'engine_number' },
      { Header: 'Nomor Rangka', accessor: 'frame_number' },
      // { Header: 'Kategori', accessor: 'category' },
      {
        Header: 'Kategori',
        accessor: 'category',
        Cell: ({ value }) => useTruckCategoriesEnums().toLabel(value),
      },
      // { Header: 'Long', accessor: 'long' },
      // { Header: 'Lat', accessor: 'lat' },
      { Header: 'Status', accessor: 'is_active_display', Cell: IsActiveCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
