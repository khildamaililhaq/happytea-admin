import { Box, Stack, Typography, Grid, useMediaQuery, useTheme } from '@mui/material'
import { memo } from 'react'
import { FormProvider } from 'react-hook-form'
import FileInput from '@components/FileInputRounded'
import StyledPaper from '@components/StyledPaper'
import FormActionButton from '@components/FormActionButton'

function useLgDown() {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.down('lg'))
}

function Form(props) {
  const { children, title, onSubmit, onDelete, ...methods } = props
  const { handleSubmit } = methods
  const match = useLgDown()
  return (
    <FormProvider {...methods}>
      <Box sx={{ py: 2, px: 2 }}>
        <Typography sx={{ fontWeight: 'bold', fontSize: '24px' }}>{title}</Typography>
        <Grid
          {...(match ? { rowSpacing: 2, pt: 2 } : { columnSpacing: 2, pl: 2 })}
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          container
        >
          <Grid
            xs={12}
            lg={3}
            component={Stack}
            sx={{ justifyContent: 'center', alignItems: 'flex-start' }}
            item
          >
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
                  <FileInput name="pic" />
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
                  <FileInput name="vehicle_registration_image" label="SRUT" />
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
                  <FileInput name="kir_image" label="KIR" />
                  <Typography sx={{ px: 5, pt: 2, fontSize: 14, textAlign: 'center' }}>
                    Diizinkan *.jpeg, *.jpg, *.png, *.gif ukuran maksimal 3,1 MB
                  </Typography>
                </Stack>
              </StyledPaper>
            </Stack>
          </Grid>
          <Grid
            xs={12}
            lg={9}
            component={Stack}
            sx={{ justifyContent: 'center', alignItems: 'flex-start' }}
            item
          >
            <StyledPaper>
              {children}
              <FormActionButton />
            </StyledPaper>
          </Grid>
        </Grid>
      </Box>
    </FormProvider>
  )
}

export default memo(Form)
