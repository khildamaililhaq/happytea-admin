import { useMemo } from 'react'
import ActionCell from './Action'

const useColumns = () => {
  const columns = useMemo(
    () => [
      { Header: 'Customer', accessor: 'customer.name', disableSortBy: true },
      // { Header: 'Alamat', accessor: 'customer.address', disableSortBy: true },
      { Header: 'OS', accessor: 'outstanding', disableSortBy: true },
      { Header: 'Referral', accessor: 'referral.name', disableSortBy: true },
      { Header: 'Jumlah', accessor: 'qty', disableSortBy: true },
      { Header: 'Terpenuhi', accessor: 'fulfilled_qty', disableSortBy: true },
      { Header: 'Jam Antar/Ambil', accessor: 'delivery_time', disableSortBy: true },
      { Header: 'Status', accessor: 'status_label', disableSortBy: true },
      { Header: 'Terbayar', accessor: 'paid_amount', disableSortBy: true },
      { Header: 'Lunas', accessor: 'is_paid_label', disableSortBy: true },
      { Header: 'Metode', accessor: 'delivery_category_label', disableSortBy: true },
      { id: '_', Header: '', Cell: ActionCell },
    ],
    []
  )
  return columns
}

export default useColumns
