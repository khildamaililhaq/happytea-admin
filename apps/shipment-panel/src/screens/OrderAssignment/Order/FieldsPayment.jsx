/* eslint-disable no-unused-vars */
import AutocompleteField from '@components/AutocompleteField2'
import { Grid, Stack, Card, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { customer, employee, enums } from '@api'
import TextField from '@components/TextFieldMoney'
import SelectField from '@components/SelectField'
import DateTimeField from '@components/DateTimeField'
import { SvgImage } from '@sanlog/components'
import { CurrencyExchange, LocalDrink, Moped, Paid } from '@mui/icons-material'
import config from './config'

const breakpointsCardSmall = {
  xs: 6,
  sm: 6,
  md: 2.4,
  lg: 2.4,
  xl: 2.4,
}

function Fields(props) {
  const { disabled = false, data } = props
  return (
    <Fragment>
      <Grid container spacing={1} sx={{ marginBottom: 5, marginTop: 5 }}>
        <Grid item {...breakpointsCardSmall}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={CurrencyExchange} />
            <Typography>Total</Typography>
            <Typography>{data?.total_price}</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCardSmall}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={CurrencyExchange} color="blue" />
            <Typography>Tagihan</Typography>
            <Typography>{data?.payment_amount}</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCardSmall}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Paid} color="green" />
            <Typography>Dibayar</Typography>
            <Typography>{data?.paid_amount}</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCardSmall}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={CurrencyExchange} color="yellow" />
            <Typography>Belum Dibayar</Typography>
            <Typography>{data?.unpaid_amount}</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCardSmall}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={CurrencyExchange} color="red" />
            <Typography>OS</Typography>
            <Typography>{data?.outstanding}</Typography>
          </Card>
        </Grid>
      </Grid>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={6} item>
          <Stack>
            <Typography variant="h6" fontWeight="bold" marginBottom="24px">
              Data Pembayaran
            </Typography>
            <Stack
              sx={{
                marginTop: '15px',
              }}
            >
              <TextField marginTop={2} name="amount" label="Jumlah Bayar" disabled={disabled} />
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
