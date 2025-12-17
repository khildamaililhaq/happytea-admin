import { memo, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { batch as api } from '@api'
import FormActionButton from '@components/FormActionButton'
import FormContainer from '@components/FormContainer'
import useUpdateHandler from './useUpdateHandler'
import useDefaultValues from './useDefaultValues'
import config from './config'
import Fields from './FieldFinish'

function Edit() {
  const defaultValues = useDefaultValues()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.finish,
    `Anda Akan Menyelesaikan ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues })

  const { reset } = methods

  const { id } = useParams()

  const serializer = useMemo(
    () => (values) => {
      const _mapped = {
        batch_date: values?.order_date,
        product_variant_id: values?.product_variant?.id,
        qty: values?.qty,
        realization_qty: values?.realization_qty,
        order_type: values?.order_type,
      }
      return _mapped
    },
    []
  )

  const includes = 'customer, destination, details.plant, details.lading'

  const showFn = (_id) => async () =>
    (await api?.show?.(_id, { params: { includes } }))?.data ?? null

  useQuery([config.name, 'show', { id }], showFn(id), {
    onSuccess: (values) => {
      reset(serializer(values))
    },
  })

  return (
    <FormContainer methods={methods} onSubmit={handleUpdate(id)} title={`Tambah ${config.title}`}>
      <Fields disabled={isLoadingUpdate} />
      <FormActionButton />
    </FormContainer>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
