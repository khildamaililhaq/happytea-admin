import { useMemo } from 'react'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama', accessor: 'title' },
      { Header: 'Deskripsi', accessor: 'description' },
      { Header: 'Modul', accessor: 'name' },
      { Header: 'Guard', accessor: 'guard_name' },
    ],
    []
  )
  return columns
}

export default useColumns
