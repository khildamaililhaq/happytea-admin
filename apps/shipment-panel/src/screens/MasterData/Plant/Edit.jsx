import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { plant as api } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useUpdateHandler from '@lib/useUpdateHandler2'
import LonLatPicker from '@components/LonLatPicker'
import { Grid, ListItemText, Stack, Typography } from '@mui/material'
import { Box } from '@mui/system'
import FormActionButton from '@components/FormActionButton'
import FieldSwitch from '@components/FieldSwitch'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'
import sx from './sx'

function Edit() {
  //

  const defaultValues = useDefaultValues()

  const mapToDefault = useMapToDefault(defaultValues)

  const resolver = useResolver()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues, resolver })

  const { reset } = methods

  const { id } = useParams()

  const showFn = (_id, _config) => async () => {
    let res = await api?.show?.(_id, _config)
    res = res?.data ?? null
    res.ladings = res?.ladings?.map?.((lading) => lading?.id) ?? []
    return res
  }

  useQuery(
    [config.name, 'show', { id }],
    showFn(id, {
      params: { includes: 'ladings, subdistrict, employee' },
    }),
    {
      onSuccess: (values) => reset(mapToDefault(values)),
    }
  )

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleUpdate())}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>Ubah {config.title}</Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={4} lg={4} xl={4}>
            <Box sx={sx.mapStyles}>
              <LonLatPicker longName="long" latName="lat" />
              <Stack direction="row" alignItems="center">
                <ListItemText
                  primary="Status Tujuan"
                  secondary="Menonaktifkan ini akan membuat data tujuan tidak dapat digunakan"
                  sx={sx.listItemText}
                  primaryTypographyProps={{ sx: sx.textPrimary }}
                />
                <FieldSwitch name="is_active" />
              </Stack>
            </Box>
          </Grid>
          <Grid item xs={12} sm={12} md={8} lg={8} xl={8}>
            <Box sx={sx.paperStyles}>
              <Fields disabled={isLoadingUpdate} />
              <FormActionButton />
            </Box>
          </Grid>
        </Grid>
      </form>
    </FormProvider>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
