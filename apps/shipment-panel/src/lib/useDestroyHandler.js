import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useDestroyHandler(api, title) {
  const fn = (params) => api?.(params?.id)

  const mutation = useMutation(fn)

  const { mutateAsync } = mutation

  const confirm = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler: confirm,
  }
}

export default useDestroyHandler
