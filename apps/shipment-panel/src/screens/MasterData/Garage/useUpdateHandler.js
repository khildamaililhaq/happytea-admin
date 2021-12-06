/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import serializer from './serializer'

function useUpdateHandler(api, title, defaultValues, mutationOptions = {}) {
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
