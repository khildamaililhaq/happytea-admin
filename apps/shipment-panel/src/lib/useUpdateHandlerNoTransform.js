import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useUpdateHandler(api, title, extraParams = {}, mutationOptions = {}) {
  const fn = async ({ id, values }) => api?.(id, values, extraParams)

  const mutation = useMutation(fn, mutationOptions)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useUpdateHandler
