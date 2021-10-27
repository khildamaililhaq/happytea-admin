import { useMutation } from 'react-query'
import { toFormData } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useConfirm from '@lib/useConfirm'

function useCreateHandler(api, title, defaultValues) {
  const mapToDefault = useMapToDefault(defaultValues)

  const fn = async ({ values }) => api?.(toFormData(mapToDefault(values)))

  const mutation = useMutation(fn)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useCreateHandler
