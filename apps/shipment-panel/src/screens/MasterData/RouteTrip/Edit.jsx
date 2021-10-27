import { Grid } from '@mui/material'
import { memo, useMemo } from 'react'
import useDeepCompareEffect from 'use-deep-compare-effect'
import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { route_trip as api, toFormData } from '@api'
import TextField from '@components/TextField'
import Form from '@components/Form'
import useHandleDelete from '@lib/useHandleDelete'
import useDefaultValues from './useDefaultValues'

function Edit() {
  const { id } = useParams()
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Rute / Perjalanan', 'Lanjutkan')

  const result = useQuery(
    ['route_trip_edit', { id }],
    async () => (await api?.show?.(id))?.data ?? null
  )

  const mutation = useMutation(async (data) => api?.update?.(id, toFormData(data)))

  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })

  useDeepCompareEffect(() => {
    methods.reset({
      code: result?.data?.code ?? '',
      destination: result?.data?.destination ?? '',
      lead_time: result?.data?.lead_time ?? '',
      round_trip: result?.data?.round_trip ?? '',
      truck_type: result?.data?.truck_type ?? '',
      capacity: result?.data?.capacity ?? '',
      regular: result?.data?.regular ?? '',
      non_regular: result?.data?.non_regular ?? '',
    })
  }, [result, methods])

  const onSubmit = useMemo(() => (data) => mutation.mutate(data), [mutation])

  return (
    <Form title="Ubah Data Pengemudi" onSubmit={onSubmit} onDelete={handleDelete(id)} {...methods}>
      <input type="hidden" name="id" />
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="code" label="Kode" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="destination" label="Tujuan" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="lead_time" label="Lead Time" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="round_trip" label="Round Trip" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="truck_type" label="Tipe Truk" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="capacity" label="Kapasitas" />
        </Grid>
      </Grid>
    </Form>
  )
}

export default memo(Edit)
