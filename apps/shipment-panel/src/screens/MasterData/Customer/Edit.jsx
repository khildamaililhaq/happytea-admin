import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { useForm } from 'react-hook-form'
import { customer as api } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useUpdateHandler from '@lib/useUpdateHandler'
import useDestroyHandler from '@lib/useDestroyHandler'
import Form from './Form'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'
import config from './config'
import Fields from './Fields'

function Edit() {
  const form_title = `Ubah Data ${config.title}`

  const defaultValues = useDefaultValues()

  const mapToDefault = useMapToDefault(defaultValues)

  const resolver = useResolver()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    defaultValues
  )

  const { handler: handleDestroy, isLoading: isLoadingDestroy } = useDestroyHandler(
    api?.destroy,
    `Anda Akan Menghapus ${config.title}`
  )

  const methods = useForm({ defaultValues, resolver })

  const { reset } = methods

  const { id } = useParams()

  const showFn = (_id, _config) => async () => {
    let res = await api?.show?.(_id, _config)
    res = res?.data ?? null
    res.plants = res?.plants?.map?.((plant) => plant?.id) ?? []
    return res
  }

  useQuery([config.name, 'show', { id }], showFn(id, { params: { includes: 'plants' } }), {
    onSuccess: (values) => reset(mapToDefault(values)),
  })

  return (
    <Form
      title={form_title}
      loading={isLoadingUpdate || isLoadingDestroy}
      onSubmit={handleUpdate(id)}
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
