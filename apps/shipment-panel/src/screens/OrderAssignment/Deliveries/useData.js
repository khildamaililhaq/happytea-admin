import { useMemo } from 'react'
import { delivery as api } from '@api'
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

  const { handler: handleFinish, isSuccess: isFinishSuccess } = useDestroyHandler(
    api?.finish,
    `Anda Akan Memulai ${config.title}`
  )

  useResetQuery(isSuccess, [config.name, 'list'])

  useResetQuery(isStartSuccess, [config.name, 'list'])

  useResetQuery(isFinishSuccess, [config.name, 'list'])

  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        total_estimation_qty: datum?.total_estimation_qty,
        total_realization_qty: datum?.total_realization_qty,
        total_unfill_qty: datum?.total_unfill_qty,
        destination_name: datum?.destination_name,
        destination_id: datum?.destination_id,
        customer_id: datum?.customer_id,
        customer_name: datum?.customer_name,
        handleDestroy: handleDestroy(datum?.id),
        handleStart: handleStart(datum?.id),
        handleFinish: handleFinish(datum?.id),
        subRows: datum?.items?.map((_details) => ({
          id: _details?.id,
          variant: _details?.variant ?? '',
          qty: _details?.qty ?? 0,
          category: _details?.category,
          fulfilled_qty: _details?.fulfilled_qty ?? 0,
          minus: _details?.minus ?? 0,
        })),
      })),
    [data, handleDestroy, handleFinish, handleStart]
  )
}

export default useData
