import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import IsActiveCell from '@components/IsActiveCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nomor Polisi', accessor: 'vin' },
      { Header: 'Nomor Mesin', accessor: 'engine_number' },
      { Header: 'Nomor Rangka', accessor: 'frame_number' },
      { Header: 'Kategori', accessor: 'category' },
      { Header: 'Long', accessor: 'long' },
      { Header: 'Lat', accessor: 'lat' },
      // { Header: 'GPS Imei', accessor: 'gps_imei' },
      // { Header: 'GPS Phone Number', accessor: 'gps_phone_number' },
      // { Header: 'GPS Sub Start', accessor: 'gps_sub_start' },
      // { Header: 'GPS Sub End', accessor: 'gps_sub_end' },
      { Header: 'Status', accessor: 'is_active_display', Cell: IsActiveCell },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
