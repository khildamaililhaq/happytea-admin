import { Chip, Grid, lighten, Stack, Typography, Card } from '@mui/material'
import { Box } from '@mui/system'
import React, { memo } from 'react'
import { ReactComponent as Logo } from '@assets/sanlog-svg.svg'
import StyledPaper from '@components/StyledPaper'
import { SvgImage } from '@sanlog/components'
import { CurrencyExchange, LocalDrink, Moped, Paid } from '@mui/icons-material'

const sx = {
  container: {
    padding: (theme) => theme.spacing(5),
  },
  titleContainer: {
    display: 'flex',
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: (theme) => theme.spacing(2),
  },
  chip: {
    color: (theme) => theme.palette.primary.main,
    backgroundColor: (theme) => lighten(theme.palette.primary.main, 0.9),
    padding: (theme) => theme.spacing(1),
    borderRadius: '6px',
    fontSize: 12,
    width: 300,
    marginBottom: (theme) => theme.spacing(1),
  },
  txShipmentNumber: {
    fontWeight: 'bold',
    fontSize: 20,
  },
  shipmentInformation: {
    display: 'flex',
  },
  shipmentMetaTitle: {
    fontSize: 20,
    color: '#9E9E9E',
    marginBottom: (theme) => theme.spacing(1),
  },
}

const breakpoints = {
  xs: 12,
  sm: 12,
  md: 4,
  lg: 4,
  xl: 4,
}

const breakpointsCard = {
  xs: 12,
  sm: 12,
  md: 3,
  lg: 3,
  xl: 3,
}

const breakpointsCardSmall = {
  xs: 12,
  sm: 12,
  md: 2.4,
  lg: 2.4,
  xl: 2.4,
}

const ShipmentInfoContainer = (props) => {
  const { number, customer, data, children } = props
  return (
    <StyledPaper sx={sx.container}>
      <Box sx={sx.titleContainer}>
        <Logo />
        <Stack alignItems="flex-end">
          <Chip label={number} sx={sx.chip} />
        </Stack>
      </Box>

      <Grid container spacing={1} sx={{ marginBottom: 5, marginTop: 5 }}>
        {customer && (
          <Grid item {...breakpoints}>
            <Typography sx={sx.shipmentMetaTitle}>Customer</Typography>
            <Typography>{customer?.name}</Typography>
            <Typography>Alamat: {customer?.address}</Typography>
          </Grid>
        )}
        <Grid item {...breakpoints}>
          <Typography sx={sx.shipmentMetaTitle}>Detail Pengambilan</Typography>
          <Typography>Jenis Pengiriman : {data?.delivery_category_label}</Typography>
          <Typography>Waktu Pengiriman: {data?.delivery_time}</Typography>
        </Grid>
      </Grid>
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
            <Typography>Unpaid</Typography>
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
      <Grid container spacing={1} sx={{ marginBottom: 5, marginTop: 5 }}>
        <Grid item {...breakpointsCard}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={LocalDrink} />
            <Typography>Jumlah Pesanan</Typography>
            <Typography>{data?.qty}</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCard}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={LocalDrink} color="green" />
            <Typography>Terpenuhi</Typography>
            <Typography>{data?.fulfilled_qty}</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCard}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={LocalDrink} color="yellow" />
            <Typography>Kekurangan</Typography>
            <Typography>{data?.qty - data?.fulfilled_qty}</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCard}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Moped} color="green" />
            <Typography>Terkirim</Typography>
            <Typography>{data?.delivered_qty}</Typography>
          </Card>
        </Grid>
      </Grid>
      {children}
    </StyledPaper>
  )
}

export default memo(ShipmentInfoContainer)
