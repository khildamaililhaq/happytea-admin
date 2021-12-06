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

  useResetQuery(isSuccess, [config.name, 'list'])

  return useMemo(
    () =>
      (data ?? [])?.map((datum) => ({
        ...datum,
        total_estimation_qty: datum?.total_estimation_qty,
        total_realization_qty: datum?.total_realization_qty,
        total_unfill_qty: datum?.total_unfill_qty,
        destination_name: datum?.destination?.name,
        destination_id: datum?.destination_id,
        customer_id: datum?.customer_id,
        customer_name: datum?.customer?.name,
        handleDestroy: handleDestroy(datum?.id),
        subRows: datum?.details?.map((_details) => ({
          id: _details?.plant?.id,
          plant_alias: _details?.plant?.alias ?? '',
          estimation_qty: _details?.estimation_qty ?? 0,
        })),
      })),
    [data, handleDestroy]
  )
}

export default useData
