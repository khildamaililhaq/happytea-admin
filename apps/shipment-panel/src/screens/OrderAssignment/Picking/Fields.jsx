import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import DateField from '@components/DateField'
import SelectField from '@components/SelectField'

import { enums } from '@api'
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
              Data Produksi
            </Typography>
            <DateField name="batch_date" label="Tanggal Order" />
            <SelectField name="product_variant_id" label="Variant" api={enums.variant} />
            {/* <RailsSelectInput name="customer_id" label="Nama Customer" api={customer} /> */}
            {/* <RailsSelectInput name="destination_id" label="Nama Tujuan" api={destination} /> */}
            <TextFieldNumber name="qty" label="Jumlah Rencana Produksi"/>
          </Stack>
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
