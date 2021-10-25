import { Grid } from '@mui/material'
import { memo, useMemo } from 'react'
import useDeepCompareEffect from 'use-deep-compare-effect'
import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { customer as api, toFormData } from '@api'
import TextInput from '@components/TextInput'
import Form from '@components/Form'
import useHandleDelete from '@lib/useHandleDelete'
import useDefaultValues from './useDefaultValues'

function Edit() {
  const { id } = useParams()
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Customer', 'Lanjutkan')

  const result = useQuery(
    ['customer_edit', { id }],
    async () => (await api?.show?.(id))?.data ?? null
  )

  const mutation = useMutation(async (data) => api?.update?.(id, toFormData(data)))

  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })
  const { reset } = methods
  const { data, isSuccess } = result

  useDeepCompareEffect(() => {
    if (isSuccess) {
      reset({
        id: data?.id ?? '',
        name: data?.name ?? '',
        code: data?.code ?? '',
        status: data?.status ?? '',
        is_active: data?.is_active ?? '',
      })
    }
  }, [reset, isSuccess, data])

  const onSubmit = useMemo(() => (values) => mutation.mutate(values), [mutation])

  return (
    <Form title="Ubah Data Customer" onSubmit={onSubmit} onDelete={handleDelete(id)} {...methods}>
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="name" label="Nama" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="code" label="Kode" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="status" label="Status" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="is_active" label="Aktif" />
        </Grid>
      </Grid>
    </Form>
  )
}

export default memo(Edit)
