//
import { useMemo } from 'react'
import { product as api } from '@api'
import useDestroyHandler from '@lib/useDestroyHandler'
import useResetQuery from '@lib/useResetQuery'
import config from './config'

function useData(data) {
  const { handler: handleDestroy, isSuccess } = useDestroyHandler(
    api?.destroy,
    `Anda Akan Menghapus ${config.title}`
  )

  useResetQuery(isSuccess, [config.name, 'list'])

  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        is_active_label: datum.is_active ? 'Aktif' : 'Tidak Aktif',
        is_active_sx: datum.is_active
          ? { backgroundColor: 'green' }
          : { backgroundColor: 'grey', color: 'red' },
        handleDestroy: handleDestroy(datum?.id),
      })),
    [data, handleDestroy]
  )
}

export default useData
