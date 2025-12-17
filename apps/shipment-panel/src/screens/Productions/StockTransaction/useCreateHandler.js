/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'
import serialize from '@lib/serialize'

function useCreateHandler(api, title, config = {}, mutationOption) {
  const transformer = (values) => {
    const stocks_attributes = []

    values?.stocks_attributes.map((value) =>
      stocks_attributes.push({
        ...value,
        material_id: value?.material?.id,
      })
    )

    const data = {
      number: values?.number,
      photo: values?.photo,
      stocks_attributes,
    }

    return serialize(flat.unflatten(flat(data)))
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
