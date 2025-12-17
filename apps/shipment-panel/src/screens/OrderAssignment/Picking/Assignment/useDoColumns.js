import { useMemo } from 'react'

const useDoColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Ketarangan', accessor: 'description' },
      { Header: 'P1', accessor: 'p1' },
      { Header: 'P2', accessor: 'p2' },
      { Header: 'P3', accessor: 'p3' },
      { Header: 'P3A', accessor: 'p3a' },
      { Header: 'P4', accessor: 'p4' },
      { Header: 'P5', accessor: 'p5' },
    ],
    []
  )
  return columns
}

export default useDoColumns
