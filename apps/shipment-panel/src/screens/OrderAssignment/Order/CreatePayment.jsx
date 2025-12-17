/* eslint-disable max-len */
import { memo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { orderManagement as api, incomes } from '@api'
import FormActionButton from '@components/FormActionButton'
import FormContainer from '@components/FormContainer'
import useLadingCostUpdateHandler from './useCreatePayment'
import useDefaultValues from './useDefaultValues'
import config from './config'
import Fields from './FieldsPayment'

function Edit() {
  const defaultValues = useDefaultValues()

  const [data, setData] = useState({})

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useLadingCostUpdateHandler(
    incomes?.create,
    'Anda Akan Membuat Pembayaran',
    defaultValues
  )

  const methods = useForm({ defaultValues })

  const { id } = useParams()

  // prettier-ignore
  const RELATIONS = 'lading, ladingRoutesCosts.plant, ladingRoutesCosts.destination'

  const showFn = (_id) => async () =>
    (await api?.show?.(_id, { params: { includes: RELATIONS } }))?.data ?? null

  useQuery([config.name, 'show', { id }], showFn(id), {
    onSuccess: (values) => {
      setData(values)
    },
  })

  return (
    <FormContainer methods={methods} onSubmit={handleUpdate(id)} title={`Buat ${config.title}`}>
      <Fields data={data} disabled={isLoadingUpdate} />
      <FormActionButton />
    </FormContainer>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
