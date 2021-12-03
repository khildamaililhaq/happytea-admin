/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'

function useDriverAllowanceUpdateHandler(api, title, defaultValues, mutationOptions = {}) {
  const serializer = (values) => {
    const lading_routes_costs = []

    values?.lading_routes_costs?.map((item) =>
      lading_routes_costs.push({
        id: item?.id !== '' ? item?.id : null,
        plant_id: item?.plant?.id,
        destination_id: item?.destination?.id,
        cost: item.cost,
        _destroy: item?._destroy,
      })
    )

    const serialize = {
      lading_id: values.lading?.id,
      lading_routes_costs,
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
