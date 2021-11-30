import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useDriverAllowanceCreateHandler(api, title, defaultValues, config = {}) {
  const serializer = (values) => {
    const lading_routes_costs = []

    values?.lading_routes_costs?.map((item) =>
      lading_routes_costs.push({
        plant_id: item?.plant?.id,
        destination_id: item?.destination?.id,
        cost: item.cost,
      })
    )

    const serialize = {
      lading_id: values?.lading?.id,
      lading_routes_costs,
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
