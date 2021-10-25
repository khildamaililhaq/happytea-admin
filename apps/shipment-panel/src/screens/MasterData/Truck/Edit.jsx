//
import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { truck as api, toFormData } from '@api'
import Form from '@components/Form'
import useHandleDelete from '@lib/useHandleDelete'
import useResetForm from '@lib/useResetForm'
//
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'
import config from './config'

import Fields from './Fields'

function Edit() {
  //
  const form_title = `Ubah Data ${config.title}`

  const { id } = useParams()

  const handleDelete = useHandleDelete(api, `Anda Akan Menghapus ${config.title}`, 'Lanjutkan')

  const showFn = (_id) => async () => (await api?.show?.(_id))?.data ?? null

  const result = useQuery([`show:${config.name}`, { id }], showFn(id))

  const { data, isSuccess } = result

  const updateFn = (_id) => async (values) => api?.update?.(_id, toFormData(values))

  const mutation = useMutation(updateFn(id))

  const { mutate } = mutation

  const defaultValues = useDefaultValues()
  const resolver = useResolver()

  const methods = useForm({ defaultValues, resolver })

  const { reset } = methods

  useResetForm(data, defaultValues, isSuccess, reset)

  return (
    <Form title={form_title} onSubmit={mutate} onDelete={handleDelete(id)} {...methods}>
      <Fields />
    </Form>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
