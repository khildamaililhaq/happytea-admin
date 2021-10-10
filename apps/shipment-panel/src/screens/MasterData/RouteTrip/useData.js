import { useMemo } from 'react'
import { route_trip as api } from '@api'
import useHandleDelete from '@lib/useHandleDelete'

function useData(data) {
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Rute / Perjalanan', 'Lanjutkan')
  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        handleDelete: handleDelete(datum?.id),
      })),
    [data, handleDelete]
  )
}

export default useData
