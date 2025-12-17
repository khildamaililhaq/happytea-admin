import { Chip, Grid, lighten, Stack, Typography } from '@mui/material'
import { Box } from '@mui/system'
import React, { memo } from 'react'
import { ReactComponent as Logo } from '@assets/sanlog-svg.svg'
import StyledPaper from '@components/StyledPaper'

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
      {children}
    </StyledPaper>
  )
}

export default memo(ShipmentInfoContainer)
