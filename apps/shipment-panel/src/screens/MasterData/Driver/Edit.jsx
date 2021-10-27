import { Grid, Stack } from '@mui/material'
import { memo, useMemo } from 'react'
import useDeepCompareEffect from 'use-deep-compare-effect'
import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { driver as api, toFormData } from '@api'
import TextField from '@components/TextField'
import FileInput from '@components/FileInput'
import Form from '@components/Form'
import useHandleDelete from '@lib/useHandleDelete'
import useDefaultValues from './useDefaultValues'

function Edit() {
  const { id } = useParams()
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Driver', 'Lanjutkan')

  const result = useQuery(
    ['drivers-edit', { id }],
    async () => (await api?.show?.(id))?.data ?? null
  )

  const mutation = useMutation(async (data) => api?.update?.(id, toFormData(data)))

  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })

  useDeepCompareEffect(() => {
    methods.reset({
      id: result?.data?.id ?? '',
      name: result?.data?.name ?? '',
      nik: result?.data?.nik ?? '',
      phone: result?.data?.phone ?? '',
      address: result?.data?.address ?? '',
      bank: result?.data?.bank ?? '',
      bank_account: result?.data?.bank_account ?? '',
      avatar: result?.data?.avatar ?? '',
    })
  }, [result, methods])

  const onSubmit = useMemo(() => (data) => mutation.mutate(data), [mutation])

  return (
    <Form title="Ubah Data Pengemudi" onSubmit={onSubmit} onDelete={handleDelete(id)} {...methods}>
      <input type="hidden" name="id" />
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="name" label="Nama" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="nik" label="NIK" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="phone" label="HP" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="address" label="Alamat" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="bank" label="Bank" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="bank_account" label="Rekening" />
        </Grid>
        <Grid xs={12} component={Stack} direction="row" justifyContent="flex-start" item>
          <FileInput name="avatar" label="Avatar" />
        </Grid>
      </Grid>
    </Form>
  )
}

export default memo(Edit)
