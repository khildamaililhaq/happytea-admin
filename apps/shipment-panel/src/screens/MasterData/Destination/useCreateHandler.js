/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import serializer from './serializer'

function useCreateHandler(api, title, defaultValues, config = {}) {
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
