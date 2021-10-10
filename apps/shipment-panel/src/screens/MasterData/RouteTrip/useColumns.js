import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Kode', accessor: 'code' },
      { Header: 'Tujuan', accessor: 'destination' },
      { Header: 'Lead Time', accessor: 'lead_time' },
      { Header: 'Round Trip', accessor: 'round_trip' },
      { Header: 'Tipe Truk', accessor: 'truck_type' },
      { Header: 'Capacity', accessor: 'capacity' },
      { Header: 'Reguler', accessor: 'regular' },
      { Header: 'Non Reguler', accessor: 'non_regular' },
      {
        id: '_',
        Header: '',
        Cell: ActionCell,
      },
    ],
    []
  )
  return columns
}

export default useColumns
