import { Grid } from '@mui/material'
import { useMemo, memo } from 'react'
import { useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { route_trip as api, toFormData } from '@api'
import TextInput from '@components/TextInput'
import Form from '@components/Form'
import useDefaultValues from './useDefaultValues'

function Create() {
  const mutation = useMutation(async (data) => api?.create?.(toFormData(data)))

  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })

  const onSubmit = useMemo(() => (data) => mutation.mutate(data), [mutation])

  return (
    <Form title="Tambah Data Rute / Perjalanan" onSubmit={onSubmit} {...methods}>
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="code" label="Kode" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="destination" label="Tujuan" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="lead_time" label="Lead Time" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="round_trip" label="Round Trip" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="truck_type" label="Tipe Truk" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="capacity" label="Kapasitas" />
        </Grid>
      </Grid>
    </Form>
  )
}

export default memo(Create)
