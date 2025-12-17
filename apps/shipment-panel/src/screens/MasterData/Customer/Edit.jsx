import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery, useQueryClient } from 'react-query'
import { useForm } from 'react-hook-form'
import { customer as api } from '@api'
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
        date_of_join: values.date_of_join,
        nip: values.nip,
        position: values.position,
        email: values.email,
        customer_category: values?.customer_category,
        referral_code: values?.referral_code,
        phone_number: values.phone_number,
        identity_number: values.identity_number,
        address: values.address,
        birthplace: values.birthplace,
        date_of_birth: values.date_of_birth,
        bank_name: values.bank_number,
        bank_number: values.bank_number,
        vaccine_status: values.vaccine_status,
        marital_status: values.marital_status,
        religion: values.religion,
        role_id: values?.role_id ?? '',
        salary: values.salary,
        customer_prices_attributes: values?.customer_prices_attributes,
        password: values?.password,
        gender: values.gender,
        photo: values?.photo,
        pic: values.pic ?? '',
        has_user: !!values?.role_id,
      }
      reset(_next_value)
    },
  })

  return (
    <Form
      title={form_title}
      loading={isLoadingUpdate || isLoadingDestroy}
      onSubmit={(value) => {
        const data = value
        if (typeof value?.photo === 'string') {
          delete data.photo
        }
        const handler = handleUpdate(id)
        return handler(serialize(data, {}))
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
