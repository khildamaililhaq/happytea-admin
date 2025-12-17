import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useCreateHandler(api, title, defaultValues, config = {}) {
  const serializer = (values) => {
    const { details, ...rest } = values
    const _values = {
      ...rest,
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
