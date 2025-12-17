import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
// import RailsSelectInput from '@components/RailsSelectInput'
import TextFieldNumber from '@components/TextFieldNumber'
import config from './config'

function Fields() {
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={4} lg={4} item>
          <Stack>
            <Typography variant="h6" fontWeight="bold" marginBottom="24px">
              Selesai Produksi
            </Typography>
            <TextFieldNumber name="realization_qty" label="Jumlah Diproduksi" />
          </Stack>
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
