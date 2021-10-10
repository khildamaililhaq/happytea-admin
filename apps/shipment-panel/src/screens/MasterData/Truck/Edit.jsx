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

  const result = useQuery(['truck-edit', { id }], async () => {
    const response = await Axios.get(
      `${env.API_HOST}${env.API_NAMESPACE}/trucks/${id}`
    )
    return response?.data
  })

  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Paper variant="outlined" square sx={{ textAlign: 'center' }}>
          <Stack sx={{ p: 2 }} justifyContent="flex-start" direction="row">
            <Typography variant="h6">Ubah Data Truk</Typography>
          </Stack>
          <Divider />
          <Stack spacing={2} p={2}>
            <TextField
              label="Nomor Polisi"
              value={result?.data?.truck?.plate_number ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
            <TextField
              label="Merek"
              value={result?.data?.truck?.brand ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
            <TextField
              label="Tahun"
              value={result?.data?.truck?.year ?? ''}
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
