/* eslint-disable no-console */
/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'
import serialize from '@lib/serialize'

function useCreateHandler(api, title, config = {}, mutationOption) {
  const transformer = (values) => {
    const order_items_attributes = []

    values?.order_items_attributes.map((value) =>
      order_items_attributes.push({
        ...value,
      })
    )

    const data = {
      customer_id: values?.customer?.id,
      sales_id: values?.sales?.id,
      delivery_category: values?.delivery_category,
      delivery_time: values?.delivery_time,
      referral_code: values?.referral_code,
      order_items_attributes,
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
