import { memo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import { plant as api } from '@api'
import useCreateHandler from '@lib/useCreateHandler2'
import LonLatPicker from '@components/LonLatPicker'
import { Grid, ListItemText, Stack, Typography } from '@mui/material'
import { Box } from '@mui/system'
import FormActionButton from '@components/FormActionButton'
import FieldSwitch from '@components/FieldSwitch'
import config from './config'
import Fields from './Fields'
import useResolver from './useResolver'
import useDefaultValues from './useDefaultValues'
import sx from './sx'
import serializer from './serializer'

function Create() {
  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const methods = useForm({ defaultValues, resolver })
  //
  const { handler: handleUpdate, ...mutation } = useCreateHandler(
    async (...[_data, _config]) => {
      const result = await api?.create(_data, _config)
      return result
    },
    `Anda Akan Menyimpan ${config.title}`,
    defaultValues
  )

  const { isSuccess, isLoading, data } = mutation

  const id = data?.data?.id

  useAfterSuccesCreate(isSuccess, id)

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(handleUpdate())}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>Tambah {config.title}</Typography>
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
              <Fields disabled={isLoading} />
              <FormActionButton />
            </Box>
          </Grid>
        </Grid>
      </form>
    </FormProvider>
  )
}

const MemoizedCreate = memo(Create)

MemoizedCreate.displayName = `${config.name}_CREATE`

export default memo(MemoizedCreate)
