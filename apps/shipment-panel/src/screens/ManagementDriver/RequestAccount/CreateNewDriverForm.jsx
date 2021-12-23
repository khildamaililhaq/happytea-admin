import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { driverRequestAccount as api } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useUpdateHandler from '@lib/useUpdateHandler4'
import { Stack, Typography, Grid, useMediaQuery, useTheme } from '@mui/material'
import FormActionButton from '@components/FormActionButton'
import FileInput from '@components/FileInputRounded'
import StyledPaper from '@components/StyledPaper'
import Fields from '../Driver/Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function useLgDown() {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.down('lg'))
}

function CreateNewDriverForm() {
  const match = useLgDown()

  const defaultValues = useDefaultValues()

  const mapToDefault = useMapToDefault(defaultValues)

  const resolver = useResolver()

  const { handler: handleUpdate, isLoading: isLoadingUpdate } = useUpdateHandler(
    api?.update,
    `Anda Akan Mengubah ${config.title}`,
    defaultValues
  )

  const methods = useForm({ defaultValues, resolver })

  const { reset, handleSubmit, register } = methods

  const { id } = useParams()

  const showFn = (_id) => async () => (await api?.show?.(_id))?.data ?? null

  useQuery([config.name, 'show', { id }], showFn(id, { params: { includes: 'user' } }), {
    onSuccess: (values) => reset(mapToDefault(values)),
  })

  return (
    <FormProvider {...methods}>
      <Stack direction="column" py={3} px={2}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px', mb: 2, mx: 2 }}>
          Tambah {config.title}
        </Typography>
        <Grid
          {...(match ? { rowSpacing: 2, pt: 2 } : { columnSpacing: 2, pl: 2 })}
          component="form"
          container
          onSubmit={handleSubmit(handleUpdate(id))}
        >
          <input
            type="text"
            value="create_new_driver"
            name="form_type"
            {...register('form_type')}
            hidden
          />
          <Grid lg={3} item>
            <Stack direction="column" spacing={2}>
              <StyledPaper>
                <Stack
                  sx={{
                    flex: 1,
                    borderRadius: 3,
                    height: 400,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  component={Stack}
                  variant="outlined"
                >
                  <FileInput name="photo" />
                  <Typography sx={{ px: 5, pt: 2, fontSize: 14, textAlign: 'center' }}>
                    Diizinkan *.jpeg, *.jpg, *.png, *.gif ukuran maksimal 3,1 MB
                  </Typography>
                </Stack>
              </StyledPaper>
              <StyledPaper>
                <Stack
                  sx={{
                    flex: 1,
                    borderRadius: 3,
                    height: 400,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  component={Stack}
                  variant="outlined"
                >
                  <FileInput name="driving_license_image" label="SIM" />
                  <Typography sx={{ px: 5, pt: 2, fontSize: 14, textAlign: 'center' }}>
                    Diizinkan *.jpeg, *.jpg, *.png, *.gif ukuran maksimal 3,1 MB
                  </Typography>
                </Stack>
              </StyledPaper>
              <StyledPaper>
                <Stack
                  sx={{
                    flex: 1,
                    borderRadius: 3,
                    height: 400,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  component={Stack}
                  variant="outlined"
                >
                  <FileInput name="vaccine_card_image" label="Kartu Vaksin" />
                  <Typography sx={{ px: 5, pt: 2, fontSize: 14, textAlign: 'center' }}>
                    Diizinkan *.jpeg, *.jpg, *.png, *.gif ukuran maksimal 3,1 MB
                  </Typography>
                </Stack>
              </StyledPaper>
            </Stack>
          </Grid>
          <Grid lg={9} item>
            <StyledPaper>
              <Fields disabled={isLoadingUpdate} />
              <FormActionButton />
            </StyledPaper>
          </Grid>
        </Grid>
      </Stack>
    </FormProvider>
  )
}

const MemoizedComponent = memo(CreateNewDriverForm)

MemoizedComponent.displayName = `${config.name}_CREATE_NEW_DRIVER_FORM`

export default MemoizedComponent
