/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useMapToDefault from '@lib/useMapToDefault'
import useConfirm from '@lib/useConfirm'
import serialize from './serialize'

function useUpdateHandler(api, title, defaultValues) {
  const mapToDefault = useMapToDefault(defaultValues)

  const transform = (values) => {
    const mapped = mapToDefault(values)
    // console.log(mapped)
    // const transformed = serialize(mapped)
    return mapped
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
