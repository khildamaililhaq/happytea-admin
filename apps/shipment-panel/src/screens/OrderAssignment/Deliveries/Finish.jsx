import { memo, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { delivery as api } from '@api'
import FormActionButton from '@components/FormActionButton'
import FormContainer from '@components/FormContainer'
import useUpdateHandler from './useUpdateHandler'
import useDefaultValues from './useDefaultValues'
import config from './config'
import Fields from './FieldFinish'

function Edit() {
  const defaultValues = useDefaultValues()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.stop,
    `Anda Akan Menyelesaikan ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues })

  const { reset } = methods

  const { id } = useParams()

  const serializer = useMemo(
    () => (values) => {
      const _mapped = {
        delivery_items_attributes: values?.delivery_items_attributes,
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
    <FormContainer
      methods={methods}
      onSubmit={handleUpdate(id)}
      title={`Selesaikan ${config.title}`}
    >
      <Fields disabled={isLoadingUpdate} />
      <FormActionButton />
    </FormContainer>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
