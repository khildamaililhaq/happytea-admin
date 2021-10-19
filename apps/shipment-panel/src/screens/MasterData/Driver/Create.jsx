import { Stack } from '@mui/material'
import { useMemo, memo } from 'react'
import { useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { driver as api, toFormData } from '@api'
import TextInput from '@components/TextInput'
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
        <TextInput name="name" label="Nama" />
        <TextInput name="nik" label="NIK" />
        <TextInput name="phone" label="HP" />
        <TextInput name="address" label="Alamat" />
        <TextInput name="bank" label="Bank" />
        <TextInput name="bank_account" label="Rekening" />
        <FileInput name="avatar" label="Avatar" />
      </Stack>
    </Form>
  )
}

export default memo(Create)
