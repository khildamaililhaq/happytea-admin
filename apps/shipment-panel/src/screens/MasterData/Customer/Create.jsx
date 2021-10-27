import { memo } from 'react'
import { useForm } from 'react-hook-form'
import Form from '@components/FormCustomer'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import { customer as api } from '@api'
import useCreateHandler from '@lib/useCreateHandler'
//
import config from './config'
import Fields from './Fields'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'

function Create() {
  const form_title = `Tambah Data ${config.title}`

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
    <Form title={form_title} onSubmit={handleUpdate()} {...methods}>
      <Fields disabled={isLoading} />
    </Form>
  )
}

const MemoizedCreate = memo(Create)

MemoizedCreate.displayName = `${config.name}_CREATE`

export default memo(MemoizedCreate)
