import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import DateField from '@components/DateField'
import DestinationField from '@components/DestinationField'
import CustomerField from '@components/CustomerField'
import config from './config'
import NestedFields from './NestedFields'
import OrderTypes from './OrderTypes'

function Fields() {
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={4} lg={4} item>
          <Stack>
            <Typography variant="h6" fontWeight="bold" marginBottom="24px">
              Data Customer
            </Typography>
            <DateField name="order_date" label="Tanggal Order" />
            <CustomerField name="customer_id" label="Nama Customer" />
            <OrderTypes name="order_type" label="Jenis Order" />
            <DestinationField name="destination_id" label="Tujuan" />
          </Stack>
        </Grid>
        <Grid xs={12} md={8} lg={8} item>
          <NestedFields />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
