import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import { useTruckCategoriesEnums } from './TruckCategoriesField'
import StatusCell from './StatusCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nomor Polisi', accessor: 'vin' },
      { Header: 'Nomor Mesin', accessor: 'engine_number' },
      { Header: 'Nomor Rangka', accessor: 'frame_number' },
      {
        Header: 'Kategori',
        accessor: 'category',
        Cell: ({ value }) => useTruckCategoriesEnums().toLabel(value),
      },
      { Header: 'Tujuan', accessor: 'destination.name', disableSortBy: true },
      { Header: 'Driver', accessor: 'driver.name', disableSortBy: true },
      { Header: 'Aktif', accessor: 'is_active', Cell: StatusCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
