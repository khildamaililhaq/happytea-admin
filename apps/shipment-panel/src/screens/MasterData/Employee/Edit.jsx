import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery, useQueryClient } from 'react-query'
import { useForm } from 'react-hook-form'
import { employee as api } from '@api'
import useUpdateHandler from '@lib/useUpdateHandlerNoTransform'
import useDestroyHandler from '@lib/useDestroyHandler'
import serialize from '@lib/serialize'
import Form from './Form'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'
import config from './config'
import Fields from './Fields'

function Edit() {
  //
  const queryClient = useQueryClient()

  const form_title = `Ubah Data ${config.title}`

  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const { id } = useParams()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    {},
    {
      onSuccess: () => {
        queryClient.invalidateQueries([config.name, 'show', { id }])
      },
    }
  )

  const { handler: handleDestroy, isLoading: isLoadingDestroy } = useDestroyHandler(
    api?.destroy,
    `Anda Akan Menghapus ${config.title}`
  )

  const methods = useForm({ defaultValues: defaultValues(), resolver: resolver() })

  const { reset } = methods

  const showFn = (_id) => async () => (await api?.show?.(_id))?.data ?? null

  useQuery([config.name, 'show', { id }], showFn(id), {
    onSuccess: (values) => {
      const _next_value = {
        name: values.name,
        join_date: values.join_date,
        nip: values.nip,
        position: values.position,
        email: values.email,
        phone_number: values.phone_number,
        identity_number: values.identity_number,
        subdistrict_id: values.subdistrict_id,
        address: values.address,
        birth_place: values.birth_place,
        birth_date: values.birth_date,
        bank_account_name: values.bank_account_name,
        bank_account_number: values.bank_account_number,
        vaccine_status: values.vaccine_status,
        marital_status: values.marital_status,
        religion: values.religion,
        gender: values.gender,
        pic: values.pic ?? '',
        has_user: !!values?.user?.id,
      }
      if (values.user?.id) {
        _next_value.user = {
          id: values.user?.id,
          role_id: values.user?.role_id,
          password: '',
        }
      }
      reset(_next_value)
    },
  })

  return (
    <Form
      title={form_title}
      loading={isLoadingUpdate || isLoadingDestroy}
      onSubmit={({ has_user, user, ..._value }) => {
        const handler = handleUpdate(id)
        const _user = user
        if (_user.id === '') delete _user.id
        return handler(
          serialize(
            {
              ..._value,
              ...(has_user ? { user: _user } : {}),
            },
            {
              // nullsAsUndefineds: true,
            }
          )
        )
      }}
      onDelete={handleDestroy(id)}
      {...methods}
    >
      <Fields disabled={isLoadingUpdate || isLoadingDestroy} />
    </Form>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
