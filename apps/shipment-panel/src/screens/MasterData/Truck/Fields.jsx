import { Grid, Divider, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import SwitchField from '@components/SwitchField'

function Fields() {
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="vin" label="Nomor Polisi" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="engine_number" label="Nomor Mesin" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="frame_number" label="Nomor Rangka" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="category" label="Kategori" />
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <Grid component={Typography} sx={{ '&.MuiGrid-item': { ml: 1, pb: 0 } }} xs={12} item>
          GPS
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="long" label="Long" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="lat" label="Lat" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="gps_imei" label="GPS IMEI" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="gps_phone_number" label="GPS Phone" />
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <Grid component={Typography} sx={{ '&.MuiGrid-item': { ml: 1, pb: 0 } }} xs={12} item>
          GPS
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <SwitchField name="is_active" label="Aktif" />
        </Grid>
      </Grid>
    </Fragment>
  )
}

export default memo(Fields)
