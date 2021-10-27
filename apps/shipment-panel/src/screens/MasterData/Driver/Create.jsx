import { Stack } from '@mui/material'
import { useMemo, memo } from 'react'
import { useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { driver as api, toFormData } from '@api'
import TextField from '@components/TextField'
import FileInput from '@components/FileInput'
import Form from '@components/Form'
import useDefaultValues from './useDefaultValues'

function Create() {
  const mutation = useMutation(async (data) => api?.create?.(toFormData(data)))

  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })

  const onSubmit = useMemo(() => (data) => mutation.mutate(data), [mutation])

  return (
    <Form title="Tambah Data Pengemudi" onSubmit={onSubmit} {...methods}>
      <Stack spacing={2} p={2}>
        <TextField name="name" label="Nama" />
        <TextField name="nik" label="NIK" />
        <TextField name="phone" label="HP" />
        <TextField name="address" label="Alamat" />
        <TextField name="bank" label="Bank" />
        <TextField name="bank_account" label="Rekening" />
        <FileInput name="avatar" label="Avatar" />
      </Stack>
    </Form>
  )
}

export default memo(Create)
