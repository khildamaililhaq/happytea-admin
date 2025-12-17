/* eslint-disable no-unused-vars */
import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import FileInput from '@components/FileInputRounded'
import TextField from '@components/TextField'
import config from './config'
import LadingRoutesCostsTable from './LadingRoutesCostsTable'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={3} lg={3} item>
          <Stack
            sx={{
              flex: 1,
              borderRadius: 3,
              height: 400,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            variant="outlined"
          >
            <FileInput name="photo"  disabled={disabled} />
            <Typography sx={{ px: 5, pt: 2, fontSize: 14, textAlign: 'center' }}>
              Diizinkan *.jpeg, *.jpg, *.png, *.gif ukuran maksimal 3,1 MB
            </Typography>
          </Stack>
        </Grid>
        <Grid xs={12} md={3} lg={3} item>
          <Stack>
            <Typography variant="h6" fontWeight="bold" marginBottom="24px">
              Nomor
            </Typography>
            <Stack>
              <TextField
                name="number"
                label="Nomor"
                disabled={disabled}
                rules={{ required: 'tidak boleh kosong' }}
              />
            </Stack>
          </Stack>
        </Grid>
        <Grid xs={12} md={6} lg={6} item>
          <LadingRoutesCostsTable />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
