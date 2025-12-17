import { useMemo } from 'react'

const useNestedColums = () => {
  const columns = useMemo(
    () => [
      { Header: 'Daftar Truk', accessor: 'truck_name' },
      { Header: 'P1', accessor: 'p1' },
      { Header: 'P2', accessor: 'p2' },
      { Header: 'P3', accessor: 'p3' },
      { Header: 'P3A', accessor: 'p3a' },
      { Header: 'P4', accessor: 'p4' },
      { Header: 'P5', accessor: 'p5' },
      { Header: 'Total', accessor: 'total' },
      { id: '_', Header: '', accessor: 'status' },
    ],
    []
  )
  return columns
}

export default useNestedColums
