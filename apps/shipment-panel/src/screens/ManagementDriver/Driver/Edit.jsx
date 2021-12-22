import { memo } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { driver as api } from '@api'
import useMapToDefault from '@lib/useMapToDefault'
import useUpdateHandler from '@lib/useUpdateHandler'
import { Stack, Typography, Grid, useMediaQuery, useTheme } from '@mui/material'
import StyledPaper from '@components/StyledPaper'
import FileInput from '@components/FileInputRounded'
import flat from 'flat'
import FormActionButton from '@components/FormActionButton'
import Fields from './Fields'
import config from './config'
import useDefaultValues from './useDefaultValues'
import useResolver from './useResolver'

function useLgDown() {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.down('lg'))
}

function Edit() {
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

  const showFn = (_id) => async () => (await api?.show?.(_id))?.data ?? null

  useQuery([config.name, 'show', { id }], showFn(id), {
    onSuccess: (values) => {
      const _values = values
      _values.tms_active = !!values.tms_active
      const mapped = mapToDefault(flat(_values))
      reset(flat.unflatten(mapped))
    },
  })

  const match = useLgDown()

  return (
    <FormProvider {...methods}>
      <Stack direction="column" py={3} px={2}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px', mb: 2, mx: 2 }}>
          Ubah {config.title}
        </Typography>
        <Grid
          {...(match ? { rowSpacing: 2, pt: 2 } : { columnSpacing: 2, pl: 2 })}
          component="form"
          container
          onSubmit={methods.handleSubmit(handleUpdate(id))}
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
              <Fields disabled={isLoadingUpdate} />
              <FormActionButton />
            </StyledPaper>
          </Grid>
        </Grid>
      </Stack>
    </FormProvider>
  )
}

const MemoizedEdit = memo(Edit)

MemoizedEdit.displayName = `${config.name}_EDIT`

export default MemoizedEdit
