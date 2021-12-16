import { memo, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { orderManagement as api } from '@api'
import FormActionButton from '@components/FormActionButton'
import FormContainer from '@components/FormContainer'
import useUpdateHandler from './useUpdateHandler'
import useDefaultValues from './useDefaultValues'
import config from './config'
import Fields from './Fields'

function Edit() {
  const defaultValues = useDefaultValues()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues })

  const { reset } = methods

  const { id } = useParams()

  const serializer = useMemo(
    () => (values) => {
      const _mapped = {
        order_date: values?.order_date,
        customer_id: values?.customer_id,
        destination_id: values?.destination_id,
        order_type: values?.order_type,
        [config.nestedFieldName]: values.details.map((_item) => ({
          id: _item.id,
          lading: {
            id: _item?.lading_id,
            name: _item?.lading?.name,
          },
          plant: {
            id: _item?.plant_id,
            name: `${_item?.plant?.alias} - ${_item?.plant?.name}`,
          },
          note: _item?.note,
          estimation_qty: _item?.estimation_qty,
          _destroy: false,
        })),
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
