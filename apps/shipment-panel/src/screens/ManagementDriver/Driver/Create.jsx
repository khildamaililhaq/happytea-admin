import { memo, useMemo } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { driver as api } from '@api'
import { Stack, Typography, Grid, useMediaQuery, useTheme } from '@mui/material'
import StyledPaper from '@components/StyledPaper'
import useCreateHandler from '@lib/useCreateHandler'
import useAfterSuccesCreate from '@lib/useAfterSuccesCreate'
import FormActionButton from '@components/FormActionButton'
import FileInput from '@components/FileInputRounded'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function useLgDown() {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.down('lg'))
}

function Create() {
  const defaultValues = useDefaultValues()

  const resolver = useResolver()

  const methods = useForm({ defaultValues, resolver })
  //
  const { handler: handleCreate, ...mutation } = useCreateHandler(
    api?.create,
    `Anda Akan Menyimpan ${config.title}`,
    defaultValues
  )

  const submitHandler = useMemo(
    () => (value) => {
      const { user, ...formValue } = value
      formValue['user.name'] = user.name
      formValue['user.phone_number'] = user.phone_number
      formValue['user.imei'] = user.imei
      formValue['user.email'] = user.email
      const handler = handleCreate()
      handler(formValue)
    },
    [handleCreate]
  )

  const { isSuccess, isLoading, data } = mutation

  const id = data?.data?.id

  useAfterSuccesCreate(isSuccess, id)

  const match = useLgDown()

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
          onSubmit={methods.handleSubmit(submitHandler)}
        >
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
              <Fields disabled={isLoading} />
              <FormActionButton />
            </StyledPaper>
          </Grid>
        </Grid>
      </Stack>
    </FormProvider>
  )
}

const MemoizedComponent = memo(Create)

MemoizedComponent.displayName = `${config.name}_CREATE_NEW_DRIVER_FORM`

export default MemoizedComponent
