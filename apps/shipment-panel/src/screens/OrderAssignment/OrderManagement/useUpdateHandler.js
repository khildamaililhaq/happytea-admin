import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useUpdateHandler(api, title, defaultValues, mutationOptions = {}) {
  const serializer = (values) => {
    const { details, ...rest } = values
    const _values = {
      ...rest,
      details: details?.map?.(({ lading, plant, ...detail }) => ({
        ...detail,
        note: detail?.note ?? null,
        lading_id: lading?.id ?? null,
        plant_id: plant?.id,
      })),
    }
    console.log(_values) // eslint-disable-line
    return _values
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

export default useUpdateHandler
