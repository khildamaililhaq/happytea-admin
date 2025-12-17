/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'
import serialize from '@lib/serialize'

function useUpdateHandler(api, title) {
  const transform = (values) => {
    const product_variant_materials_attributes = []

    values?.product_variant_materials_attributes.map((value) =>
      product_variant_materials_attributes.push({
        ...value,
        material_id: value?.material?.id,
      })
    )

    const data = {
      product_id: values?.product?.id,
      cup_id: values?.cup?.id,
      photo: values?.photo,
      price: values?.price,
      customer_categories: values?.customer_categories,
      expired_in: values?.expired_in,
      product_variant_materials_attributes,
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
