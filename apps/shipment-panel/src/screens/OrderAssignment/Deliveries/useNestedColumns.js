import { useMemo } from 'react'
// import ActionCell from './ActionCell'

// import FieldLading from './FieldLading'
import FieldPlant from './FieldPlant'
import FieldUnit from './FieldUnit'
// import FieldNote from './FieldNote'

const useNestedColums = () => {
  const columns = useMemo(
    () => [
      { Header: 'Nama Plant', accessor: 'plant', Cell: FieldPlant },
      // { Header: 'Jenis Muatan', accessor: 'lading', Cell: FieldLading },
      { Header: 'Jumlah Unit', accessor: 'estimation_qty', Cell: FieldUnit },
      // { Header: 'Catatan', accessor: 'note', Cell: FieldNote },
      // { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useNestedColums
