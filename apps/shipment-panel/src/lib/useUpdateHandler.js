/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useMapToDefault from '@lib/useMapToDefault'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'
import serialize from './serialize'

function useUpdateHandler(api, title, defaultValues, mutationOptions = {}) {
  const mapToDefault = useMapToDefault(defaultValues)

  const transform = (values) => {
    return serialize(values)
  }

  const fn = async ({ id, values }) => api?.(id, transform(values))

  const mutation = useMutation(fn, mutationOptions)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useUpdateHandler
