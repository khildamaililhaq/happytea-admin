/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'
import serialize from '@lib/serialize'

function useUpdateHandler(api, title) {
  const transform = (values) => {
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
