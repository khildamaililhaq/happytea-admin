import { Chip, Grid, lighten, Stack, Typography, Card } from '@mui/material'
import { Box } from '@mui/system'
import React, { memo } from 'react'
import { ReactComponent as Logo } from '@assets/sanlog-svg.svg'
import StyledPaper from '@components/StyledPaper'
import { SvgImage } from '@sanlog/components'
import {
  CurrencyExchange,
  ShoppingCartCheckout,
  LocalDrink,
  Moped,
  Paid,
} from '@mui/icons-material'
// import { ReactComponent as DashboardOrder } from '@assets/dashboard_order.svg'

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
  xs: 6,
  sm: 6,
  md: 3,
  lg: 3,
  xl: 3,
}

const breakpointsCard3 = {
  xs: 6,
  sm: 6,
  md: 3,
  lg: 3,
  xl: 3,
}

const breakpointsCardSmall = {
  xs: 6,
  sm: 6,
  md: 2.5,
  lg: 2.5,
  xl: 2.5,
}

const ShipmentInfoContainer = (props) => {
  const { data, children } = props
  return (
    <StyledPaper sx={sx.container}>
      <Box sx={sx.titleContainer}>
        <Logo />
        <Stack alignItems="flex-end">
          <Chip label={data?.referral_code} sx={sx.chip} />
        </Stack>
      </Box>

      <Grid container spacing={1} sx={{ marginBottom: 5, marginTop: 5 }}>
        {data && (
          <Grid item {...breakpoints}>
            <Typography sx={sx.shipmentMetaTitle}>Customer</Typography>
            <Typography>{data?.name}</Typography>
            <Typography>Alamat: {data?.address}</Typography>
          </Grid>
        )}
        <Grid item {...breakpointsCard}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Paid} color="red" />
            <Typography>Outstanding</Typography>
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
            <SvgImage icon={ShoppingCartCheckout} color="green" />
            <Typography>Selesai</Typography>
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
            <SvgImage icon={LocalDrink} color="green" />
            <Typography>Terbeli</Typography>
          </Card>
        </Grid>
      </Grid>
      <Grid container spacing={1} sx={{ marginBottom: 5, marginTop: 5 }}>
        <Grid item {...breakpointsCard3}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={CurrencyExchange} color="green" />
            <Typography>Terbayar</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCard3}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={ShoppingCartCheckout} color="blue" />
            <Typography>Aktif</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCard3}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={Moped} color="blue" />
            <Typography>Proses</Typography>
          </Card>
        </Grid>
        <Grid item {...breakpointsCard3}>
          <Card
            direction="row"
            sx={{ flex: 1, borderRadius: 1, alignItems: 'center', p: 2 }}
            variant="outlined"
            component={Stack}
            spacing={2}
          >
            <SvgImage icon={LocalDrink} color="red" />
            <Typography>Retur</Typography>
          </Card>
        </Grid>
      </Grid>
      {children}
    </StyledPaper>
  )
}

export default memo(ShipmentInfoContainer)
