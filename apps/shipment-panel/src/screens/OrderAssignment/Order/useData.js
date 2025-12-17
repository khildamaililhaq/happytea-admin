//
import { useMemo } from 'react'
import { orderManagement as api } from '@api'
import useDestroyHandler from '@lib/useDestroyHandler'
import useResetQuery from '@lib/useResetQuery'
import config from './config'

function useData(data) {
  const { handler: handleDestroy, isSuccess } = useDestroyHandler(
    api?.destroy,
    `Anda Akan Menghapus ${config.title}`
  )

  const { handler: handleStart, isSuccess: isStartSuccess } = useDestroyHandler(
    api?.start,
    `Anda Akan Memulai ${config.title}`
  )

  useResetQuery(isStartSuccess, [config.name, 'list'])

  useResetQuery(isSuccess, [config.name, 'list'])

  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        handleDestroy: handleDestroy(datum?.id),
        handleStart: handleStart(datum?.id),
      })),
    [data, handleDestroy, handleStart]
  )
}

export default useData
