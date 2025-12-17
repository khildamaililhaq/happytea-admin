import { useMemo } from 'react'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Product', accessor: 'product.name' },
      { Header: 'Varian', accessor: 'cup.name' },
      { Header: 'Total', accessor: 'total' },
      { Header: 'Expired', accessor: 'expired' },
      { Header: 'E7', accessor: 'e7' },
      { Header: 'E6', accessor: 'e6' },
      { Header: 'E5', accessor: 'e5' },
      { Header: 'E4', accessor: 'e4' },
      { Header: 'E3', accessor: 'e3' },
      { Header: 'E2', accessor: 'e2' },
      { Header: 'E1', accessor: 'e1' },
    ],
    []
  )
  return columns
}

export default useColumns
