import { Grid, Divider, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import SwitchField from '@components/SwitchField'
import TruckCategoriesField from './TruckCategoriesField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="vin" label="Nomor Polisi" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="engine_number" label="Nomor Mesin" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="frame_number" label="Nomor Rangka" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TruckCategoriesField />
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
          <TextField name="long" label="Long" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="lat" label="Lat" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="gps_imei" label="GPS IMEI" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="gps_phone_number" label="GPS Phone" disabled={disabled} />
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
          <SwitchField name="is_active" label="Aktif" disabled={disabled} />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
