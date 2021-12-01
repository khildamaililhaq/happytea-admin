import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useCreateHandler(api, title, config = {}, mutationOption) {
  const fn = async ({ values }) => api?.(values, config)

  const mutation = useMutation(fn, mutationOption)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useCreateHandler
