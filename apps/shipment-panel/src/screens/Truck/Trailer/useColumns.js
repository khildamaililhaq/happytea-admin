/* eslint-disable no-unused-vars */
import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
import IsActiveCell from '@components/IsActiveCell'
import { useTrailerCategoriesEnums } from './TrailerCategoriesField'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nomor Buntut', accessor: 'vin' },
      { Header: 'Kode', accessor: 'code' },
      {
        Header: 'Kategori',
        accessor: 'category',
        Cell: ({ value }) => useTrailerCategoriesEnums().toLabel(value),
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
