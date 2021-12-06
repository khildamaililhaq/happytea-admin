import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useCreateHandler(api, title, defaultValues, config = {}) {
  const serializer = (values) => {
    const { details, ...rest } = values
    const _values = {
      ...rest,
      details: details?.map?.(({ lading, plant, ...detail }) => ({
        ...detail,
        note: detail?.note ?? null,
        lading_id: lading?.id ?? null,
        plant_id: plant.id,
      })),
    }
    console.log(_values) // eslint-disable-line
    return _values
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

export default useCreateHandler
