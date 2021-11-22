/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import { toFormData } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useConfirm from '@lib/useConfirm'
import serialize from '@lib/serialize'
import flat from 'flat'

function useCreateHandler(api, title, defaultValues, config = {}) {
  const mapToDefault = useMapToDefault(defaultValues)

  const transformer = (values) => {
    return serialize(flat.unflatten(mapToDefault(flat(values))))
    // return values
    // return toFormData(mapToDefault(flat(values)))
  }

  const fn = async ({ values }) => api?.(transformer(values), config)

  const mutation = useMutation(fn)

  const { mutateAsync } = mutation

  const handler = useConfirm(title, mutateAsync)

  return {
    ...mutation,
    handler,
  }
}

export default useCreateHandler
