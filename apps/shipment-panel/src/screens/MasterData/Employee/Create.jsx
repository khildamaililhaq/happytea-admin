import { memo } from 'react'
import { useForm } from 'react-hook-form'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import { employee as api } from '@api'
import useCreateHandler from '@lib/useCreateHandlerNoTransform'
import serialize from '@lib/serialize'
import Form from './Form'
import config from './config'
import Fields from './Fields'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'

function Create() {
  const form_title = `Tambah Data ${config.title}`

  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const methods = useForm({ defaultValues: defaultValues(), resolver: resolver() })
  //
  const { handler: handleCreate, ...mutation } = useCreateHandler(
    api?.create,
    `Anda Akan Menyimpan ${config.title}`,
    defaultValues()
  )

  const { isSuccess, isLoading, data } = mutation

  const id = data?.data?.id

  useAfterSuccesCreate(isSuccess, id)

  return (
    <Form
      title={form_title}
      onSubmit={({ has_user, user, ..._value }) => {
        const handler = handleCreate()
        const _user = user
        delete _user.id
        return handler(
          serialize(
            {
              ..._value,
              ...(has_user ? { user: { ..._user } } : {}),
            },
            {
              // nullsAsUndefineds: true,
            }
          )
        )
      }}
      {...methods}
    >
      <Fields disabled={isLoading} />
    </Form>
  )
}

const MemoizedCreate = memo(Create)

MemoizedCreate.displayName = `${config.name}_CREATE`

export default memo(MemoizedCreate)
