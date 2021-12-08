import { memo } from 'react'
import { useForm } from 'react-hook-form'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import { permission as api } from '@api'
import useCreateHandler from '@lib/useCreateHandler'
//
import FormContainer from '@components/FormContainer'
import FormActionButton from '@components/FormActionButton'
import config from './config'
import Fields from './Fields'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'

function Create() {
  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const methods = useForm({ defaultValues, resolver })
  //
  const { handler: handleUpdate, ...mutation } = useCreateHandler(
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
