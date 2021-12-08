import { memo } from 'react'
import { useForm } from 'react-hook-form'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import { ladingCost as api } from '@api'
import useLadingCostCreateHandler from '@lib/useLadingCostCreateHandler'
//
import FormActionButton from '@components/FormActionButton'
import FormContainer from '@components/FormContainer'
import config from './config'
import Fields from './Fields'
import useDefaultValues from './useDefaultValues'

function Create() {
  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })
  //
  const { handler: handleUpdate, ...mutation } = useLadingCostCreateHandler(
    api?.create,
    `Anda Akan Menyimpan ${config.title}`,
    defaultValues
  )

  const { isSuccess, isLoading, data } = mutation

  const id = data?.data?.id

  useAfterSuccesCreate(isSuccess, id)

  return (
    <FormContainer methods={methods} onSubmit={handleUpdate()} title={`Tambah ${config.title}`}>
      <Fields disabled={isLoading} />
      <FormActionButton />
    </FormContainer>
  )
}

const MemoizedCreate = memo(Create)

MemoizedCreate.displayName = `${config.name}_CREATE`

export default memo(MemoizedCreate)
