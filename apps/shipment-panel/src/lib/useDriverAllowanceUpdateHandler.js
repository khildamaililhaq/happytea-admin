/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'

function useDriverAllowanceUpdateHandler(api, title, defaultValues, mutationOptions = {}) {
  const serializer = (values) => {
    const ptd_allowances = []
    const ptp_allowances = []

    values?.ptd_allowances?.map((item) =>
      ptd_allowances.push({
        id: item?.id !== '' ? item?.id : null,
        plant_id: item?.plant?.id,
        destination_id: item?.destination?.id,
        allowance: item.allowance,
        _destroy: item?._destroy,
      })
    )

    values?.ptp_allowances?.map((item) =>
      ptp_allowances.push({
        id: item?.id !== '' ? item?.id : null,
        plant_origin_id: item?.plant_origin?.id,
        plant_destination_id: item?.plant_destination?.id,
        allowance: item.allowance,
        _destroy: item?._destroy,
      })
    )

    const serialize = {
      truck_category: values.truck_category,
      ptd_allowances,
      ptp_allowances,
    }

    return serialize
  }

  const fn = async ({ id, values }) => api?.(id, serializer(values))

  const mutation = useMutation(fn, mutationOptions)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useDriverAllowanceUpdateHandler
