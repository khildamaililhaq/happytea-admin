/* eslint-disable no-unused-vars */
import {
  Box,
  Typography,
  Paper,
  TextField,
  Stack,
  Divider,
  Button,
} from '@mui/material'
import { Fragment } from 'react'
import { useParams, useHistory } from 'react-router-dom'
import Axios from 'axios'
import { useQuery } from 'react-query'
import env from '@config/env'

function Edit() {
  const { id } = useParams()
  const { goBack } = useHistory()

  const result = useQuery(['route-trip-edit', { id }], async () => {
    const response = await Axios.get(
      `${env.API_HOST}${env.API_NAMESPACE}/route-trips/${id}`
    )
    return response?.data
  })

  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Paper variant="outlined" square sx={{ textAlign: 'center' }}>
          <Stack sx={{ p: 2 }} justifyContent="flex-start" direction="row">
            <Typography variant="h6">Ubah Data Rute Perjalanan</Typography>
          </Stack>
          <Divider />
          <Stack spacing={2} p={2}>
            <TextField
              label="Kode"
              value={result?.data?.routeTrip?.code ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
            <TextField
              label="Tujuan"
              value={result?.data?.routeTrip?.destination ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
            <TextField
              label="Kapasitas"
              value={result?.data?.routeTrip?.capacity ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
          </Stack>
          <Divider />
          <Stack
            sx={{ p: 2 }}
            justifyContent="flex-end"
            direction="row"
            spacing={2}
          >
            <Button color="primary" variant="contained" disableElevation>
              Simpan
            </Button>
            <Button
              color="primary"
              variant="outlined"
              disableElevation
              onClick={goBack}
            >
              Batal
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Fragment>
  )
}

export default Edit
