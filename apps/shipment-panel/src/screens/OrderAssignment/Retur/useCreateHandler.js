/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'

function useCreateHandler(api, title, config = {}, mutationOption) {
  const transformer = (values) => {
    const data = {
      ...values,
      customer_id: values?.customer?.id,
    }

    return data
  }

  const fn = async ({ values }) => api?.(transformer(values), config)

  const mutation = useMutation(fn, mutationOption)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useCreateHandler
