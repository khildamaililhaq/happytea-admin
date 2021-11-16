/* eslint-disable no-unused-vars */
import {
  Button,
  Divider,
  Paper,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  Grid,
  Box,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import { memo } from 'react'
import { useHistory } from 'react-router-dom'
import { FormProvider } from 'react-hook-form'
import { Close as CloseIcon, Save as SaveIcon, Delete as DeleteIcon } from '@mui/icons-material'
import FileInput from '@components/FileInput2'

import image from '@assets/example_people.png'

import TableCustomerPic from './TableCustomerPic'

function useLgDown() {
  const theme = useTheme()
  return useMediaQuery(theme.breakpoints.down('lg'))
}

function Form(props) {
  const { children, title, onSubmit, onDelete, ...methods } = props
  const { goBack } = useHistory()
  const { handleSubmit } = methods
  const match = useLgDown()

  return (
    <FormProvider {...methods}>
      <Box sx={{ py: 2, px: 2 }}>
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
            <Paper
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
            </Paper>
          </Grid>
          <Grid
            xs={12}
            lg={9}
            component={Stack}
            sx={{ justifyContent: 'center', alignItems: 'flex-start' }}
            item
          >
            <Paper variant="outlined" square sx={{ borderRadius: 3, flex: 1 }}>
              <Stack sx={{ p: 2 }} direction="row">
                <Typography variant="h6" sx={{ flex: 1 }}>
                  {title}
                </Typography>
                <Tooltip title="Kembali">
                  <IconButton size="small" sx={{ alignSelf: 'flex-end' }} onClick={goBack}>
                    <CloseIcon />
                  </IconButton>
                </Tooltip>
              </Stack>
              <Divider />
              {children}
              <Divider />
              <TableCustomerPic />
              <Stack sx={{ p: 2 }} justifyContent="flex-end" direction="row" spacing={2}>
                <Button
                  sx={{ borderRadius: (theme) => theme.spacing(1) }}
                  color="success"
                  variant="contained"
                  disableElevation
                  type="submit"
                  startIcon={<SaveIcon />}
                >
                  Simpan
                </Button>
                {onDelete && typeof onDelete === 'function' && (
                  <Button
                    sx={{ borderRadius: (theme) => theme.spacing(1) }}
                    color="warning"
                    variant="outlined"
                    disableElevation
                    onClick={onDelete}
                    startIcon={<DeleteIcon />}
                  >
                    Hapus
                  </Button>
                )}
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </FormProvider>
  )
}

export default memo(Form)
