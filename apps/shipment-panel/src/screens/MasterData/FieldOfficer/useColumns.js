import { useMemo } from 'react'
import ActionCell from '@components/ActionCell'
// import SwitchCell from './SwitchCell'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Name', accessor: 'name' },
      { Header: 'Identitas Nomor', accessor: 'identity_number' },
      { Header: 'Tanggal Gabung', accessor: 'join_date' },
      { Header: 'Alamat', accessor: 'address' },
      { Header: 'Bank', accessor: 'bank_account_name' },
      { Header: 'Nomor Rekening', accessor: 'bank_account_number' },
      { Header: 'Tanggal Lahir', accessor: 'birth_date' },
      { Header: 'Tempat Lahir', accessor: 'birth_place' },
      { Header: 'Jabatan', accessor: 'position' },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
