//
import { useMemo } from 'react'
import { driverRequestAccount as api } from '@api'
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
        handleDestroy: handleDestroy(datum?.id),
      })),
    [data, handleDestroy]
  )
}

export default useData
