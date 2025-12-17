/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'
import serialize from '@lib/serialize'

function useUpdateHandler(api, title) {
  const transform = (values) => {
    const data = {
      ...values,
      customer_id: values?.customer?.id,
    }

    if (typeof values?.photo === 'string') {
      delete data.photo
    }

    return serialize(flat.unflatten(flat(data)))
  }

  const fn = async ({ id, values }) => api?.(id, transform(values))

  const mutation = useMutation(fn)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useUpdateHandler
