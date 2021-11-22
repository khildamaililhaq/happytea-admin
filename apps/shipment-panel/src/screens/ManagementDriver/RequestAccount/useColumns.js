/* eslint-disable react/jsx-filename-extension */
// import ActionCell from '@components/ActionCell'
import DriverActionDropdown from '@components/DriverActionDropdown'
import { useMemo } from 'react'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Imei', accessor: 'imei' },
      { name: '_', Header: 'Aksi', Cell: DriverActionDropdown },
      // { name: '_', Header: 'Aksi', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
