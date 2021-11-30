import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useDriverAllowanceCreateHandler(api, title, defaultValues, config = {}) {
  const serializer = (values) => {
    const ptd_allowances = []
    const ptp_allowances = []

    values?.ptd_allowances?.map((item) =>
      ptd_allowances.push({
        plant_id: item?.plant?.id,
        destination_id: item?.destination?.id,
        allowance: item.allowance,
      })
    )

    values?.ptp_allowances?.map((item) =>
      ptp_allowances.push({
        plant_origin_id: item?.plant_origin?.id,
        plant_destination_id: item?.plant_destination?.id,
        allowance: item.allowance,
      })
    )

    const serialize = {
      truck_category: values.truck_category,
      ptd_allowances,
      ptp_allowances,
    }

    return serialize
  }

  const fn = async ({ values }) => api?.(serializer(values), config)

  const mutation = useMutation(fn)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useDriverAllowanceCreateHandler
