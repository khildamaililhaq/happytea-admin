import { Grid } from '@mui/material'
import { memo, useMemo } from 'react'
import useDeepCompareEffect from 'use-deep-compare-effect'
import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { role as api, toFormData } from '@api'
import TextInput from '@components/TextInput'
import Form from '@components/Form'
import useHandleDelete from '@lib/useHandleDelete'
import useDefaultValues from './useDefaultValues'

function Edit() {
  const { id } = useParams()
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Role', 'Lanjutkan')

  const result = useQuery(['role_edit', id], async () => (await api?.show?.(id))?.data ?? null)

  const mutation = useMutation(async (data) => api?.update?.(id, toFormData(data)))

  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })

  useDeepCompareEffect(() => {
    methods.reset({
      id: result?.data?.id ?? '',
      name: result?.data?.name ?? '',
      guard_name: result?.data?.guard_name ?? '',
      group: result?.data?.group ?? '',
    })
  }, [result, methods])

  const onSubmit = useMemo(() => (data) => mutation.mutate(data), [mutation])

  return (
    <Form title="Ubah Data Role" onSubmit={onSubmit} onDelete={handleDelete(id)} {...methods}>
      <input type="hidden" name="id" />
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="name" label="Nama" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="guard_name" label="Guard" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="group" label="Kelompok" />
        </Grid>
      </Grid>
    </Form>
  )
}

export default memo(Edit)
