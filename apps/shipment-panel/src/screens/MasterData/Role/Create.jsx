import { Grid } from '@mui/material'
import { useMemo, memo } from 'react'
import { useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { role as api, toFormData } from '@api'
import TextInput from '@components/TextInput'
import Form from '@components/Form'
import useDefaultValues from './useDefaultValues'

function Create() {
  const mutation = useMutation(async (data) => api?.create?.(toFormData(data)))

  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })

  const onSubmit = useMemo(() => (data) => mutation.mutate(data), [mutation])

  return (
    <Form title="Tambah Data Role" onSubmit={onSubmit} {...methods}>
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

export default memo(Create)
