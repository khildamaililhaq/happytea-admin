import { useMemo } from 'react'
import ActionCell from './ActionIndex'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { id: 'name', Header: 'Name', accessor: 'name' },
      { Header: 'HP', accessor: 'phone_number' },
      { Header: 'OS', accessor: 'outstanding' },
      { Header: 'Kategori', accessor: 'customer_category_label', disableSortBy: true },
      { Header: 'Alamat', accessor: 'address', disableSortBy: true },
      { Header: 'Plant', accessor: 'plant.name', disableSortBy: true },
      { id: '_', Header: '', Cell: ActionCell, disableSortBy: true },
    ],
    []
  )
  return columns
}

export default useColumns
