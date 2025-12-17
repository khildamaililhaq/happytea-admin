/* eslint-disable no-unused-vars */
import AutocompleteField from '@components/AutocompleteField2'
import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { customer, employee, enums } from '@api'
import TextField from '@components/TextField'
import SelectField from '@components/SelectField'
import DateTimeField from '@components/DateTimeField'
import config from './config'
import LadingRoutesCostsTable from './LadingRoutesCostsTable'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={3} lg={3} item>
          <Stack>
            <Typography variant="h6" fontWeight="bold" marginBottom="24px">
              Data Varian
            </Typography>
            <Stack>
              <AutocompleteField
                name="customer"
                label="Customer"
                disabled={disabled}
                api={customer.index}
                searchKey="name"
                rules={{ required: 'tidak boleh kosong' }}
                getOptionLabel={(option) => option.name}
              />
            </Stack>
            <Stack marginTop={2}>
              <SelectField
                name="delivery_category"
                label="Cara Pengiriman"
                disabled={disabled}
                api={enums.deliveryCategory}
                rules={{ required: 'tidak boleh kosong' }}
              />
            </Stack>
            <Stack>
              <AutocompleteField
                marginTop={2}
                name="sales"
                label="Sales"
                disabled={disabled}
                api={employee.index}
                addedParams={{ 'q[position_eq]': 2 }}
                searchKey="name"
                rules={{ required: 'tidak boleh kosong' }}
                getOptionLabel={(option) => option.name}
              />
            </Stack>
            <Stack
              sx={{
                marginTop: '15px',
              }}
            >
              <TextField
                marginTop={2}
                name="referral_code"
                label="Kode Referral"
                disabled={disabled}
              />
            </Stack>
            <Stack
              sx={{
                marginTop: '15px',
              }}
            >
              <DateTimeField
                marginTop={2}
                name="delivery_time"
                label="Jam Pengiriman"
                views={['day', 'hours']}
                disabled={disabled}
              />
            </Stack>
          </Stack>
        </Grid>
        <Grid xs={12} md={9} lg={9} item>
          <LadingRoutesCostsTable />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
