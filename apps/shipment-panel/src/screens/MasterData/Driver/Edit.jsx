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

  const result = useQuery(['drivers-edit', { id }], async () => {
    const response = await Axios.get(
      `${env.API_HOST}${env.API_NAMESPACE}/drivers/${id}`
    )
    return response?.data
  })

  return (
    <Fragment>
      <Box sx={{ p: 2 }}>
        <Paper variant="outlined" square sx={{ textAlign: 'center' }}>
          <Stack sx={{ p: 2 }} justifyContent="flex-start" direction="row">
            <Typography variant="h6">Ubah Data Pengemudi</Typography>
          </Stack>
          <Divider />
          <Stack spacing={2} p={2}>
            <TextField
              label="Nama"
              value={result?.data?.driver?.name ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
            <TextField
              label="NIK"
              value={result?.data?.driver?.nik ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
            <TextField
              label="HP"
              value={result?.data?.driver?.phone ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
            <TextField
              label="Alamat"
              value={result?.data?.driver?.address ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
              multiline
            />
            <TextField
              label="Bank"
              value={result?.data?.driver?.bank ?? ''}
              size="small"
              InputProps={{
                inputProps: {
                  autoComplete: 'off',
                  spellCheck: 'false',
                },
              }}
            />
            <TextField
              label="Rekening"
              value={result?.data?.driver?.bank_account ?? ''}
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
