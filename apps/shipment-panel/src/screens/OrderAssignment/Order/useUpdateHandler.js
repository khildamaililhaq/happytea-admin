/* eslint-disable no-unused-vars */
import { useMutation } from 'react-query'
import useConfirm from '@lib/useConfirm'
import flat from 'flat'
import serialize from '@lib/serialize'

function useUpdateHandler(api, title) {
  const transform = (values) => {
    const order_items_attributes = []

    values?.order_items_attributes.map((value) =>
      order_items_attributes.push({
        ...value,
      })
    )

    const data = {
      customer_id: values?.customer?.id,
      delivery_time: values?.delivery_time,
      delivery_category: values?.delivery_category,
      sales_id: values?.sales?.id,
      referral_code: values?.referral_code,
      order_items_attributes,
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
