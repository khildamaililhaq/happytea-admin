/* eslint-disable max-len */
import { memo, useCallback, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { transactions as api } from '@api'
import FormActionButton from '@components/FormActionButton'
import FormContainer from '@components/FormContainer'
import useLadingCostUpdateHandler from './useUpdateHandler'
import useDefaultValues from './useDefaultValues'
import config from './config'
import Fields from './Fields'

function Edit() {
  const defaultValues = useDefaultValues()
  const [isPublished, setIsPublished] = useState(true)

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useLadingCostUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues })

  const { reset } = methods

  const { id } = useParams()

  const serializer = useCallback((values) => {
    const { stocks_attributes } = values

    const serialize = {
      number: values?.number,
      photo: values?.photo,
      stocks_attributes,
    }

    return serialize
  }, [])

  // prettier-ignore
  const RELATIONS = 'lading, ladingRoutesCosts.plant, ladingRoutesCosts.destination'

  const showFn = (_id) => async () =>
    (await api?.show?.(_id, { params: { includes: RELATIONS } }))?.data ?? null

  useQuery([config.name, 'show', { id }], showFn(id), {
    onSuccess: (values) => {
      setIsPublished(values?.is_published)
      reset(serializer(values))
    },
  })

  return (
    <FormContainer methods={methods} onSubmit={handleUpdate(id)} title={`Ubah ${config.title}`}>
      <Fields disabled={isLoadingUpdate || isPublished} />
      <FormActionButton />
    </FormContainer>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
