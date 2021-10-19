import { Grid } from '@mui/material'
import { memo, useMemo } from 'react'
import useDeepCompareEffect from 'use-deep-compare-effect'
import { useParams } from 'react-router-dom'
import { useQuery, useMutation } from 'react-query'
import { useForm } from 'react-hook-form'
import { truck as api, toFormData } from '@api'
import TextInput from '@components/TextInput'
import Form from '@components/Form'
import useHandleDelete from '@lib/useHandleDelete'
import useDefaultValues from './useDefaultValues'

function Edit() {
  const { id } = useParams()
  const handleDelete = useHandleDelete(api, 'Anda Akan Menghapus Truk', 'Lanjutkan')

  const result = useQuery(['truck_edit', { id }], async () => (await api?.show?.(id))?.data ?? null)

  const mutation = useMutation(async (data) => api?.update?.(id, toFormData(data)))

  const defaultValues = useDefaultValues()

  const methods = useForm({ defaultValues })

  useDeepCompareEffect(() => {
    methods.reset({
      id: result?.data?.id ?? '',
      brand: result?.data?.brand ?? '',
      plate_number: result?.data?.plate_number ?? '',
      status: result?.data?.status ?? '',
      year: result?.data?.year ?? '',
    })
  }, [result, methods])

  const onSubmit = useMemo(() => (data) => mutation.mutate(data), [mutation])

  return (
    <Form title="Ubah Data Truk" onSubmit={onSubmit} onDelete={handleDelete(id)} {...methods}>
      <input type="hidden" name="id" />
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="brand" label="Merek" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="plate_number" label="Nomor Polisi" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextInput name="year" label="Tahun" />
        </Grid>
      </Grid>
    </Form>
  )
}

export default memo(Edit)
