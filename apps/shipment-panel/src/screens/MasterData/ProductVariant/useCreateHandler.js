/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'
import serialize from '@lib/serialize'

function useCreateHandler(api, title, config = {}, mutationOption) {
  const transformer = (values) => {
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
      expired_in: values?.expired_in,
      customer_categories: values?.customer_categories,
      product_variant_materials_attributes,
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
