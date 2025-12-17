import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
// import DateField from '@components/DateField'
import SelectField from '@components/SelectField'

import { enums } from '@api'
// import RailsSelectInput from '@components/RailsSelectInput'
// import TextFieldNumber from '@components/TextFieldNumber'
import config from './config'

function Fields() {
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={4} lg={4} item>
          <Stack>
            <Typography variant="h6" fontWeight="bold" marginBottom="24px">
              Data Pengiriman
            </Typography>
            <SelectField name="user_id" label="Kurir" api={enums.sprinter} />
            {/* <RailsSelectInput name="customer_id" label="Nama Customer" api={customer} /> */}
            {/* <RailsSelectInput name="destination_id" label="Nama Tujuan" api={destination} /> */}
          </Stack>
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
