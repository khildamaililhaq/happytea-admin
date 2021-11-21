import { Grid, Divider, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import DateField from '@components/DateField'
import DestinationField from '@components/DestinationField'
import DriverField from '@components/DriverField'
import YearField from '@components/YearField'
import TruckCategoriesField from './TruckCategoriesField'
import CapacityField from './CapacityField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={4} item>
          <DestinationField />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="name" label="Merk Truk" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TruckCategoriesField />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="vin" label="Nomor Polisi" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <YearField name="years" label="Tahun" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <DateField name="vin_exp_date" label="Kadaluarsa STNK" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <DateField name="kir_exp_date" label="Kadaluarsa KIR" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="engine_number" label="Nomor Mesin" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="frame_number" label="Nomor Rangka" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="registration_location" label="Regional SAMSAT" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <DriverField />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <CapacityField name="capacity" label="Kapasitas Muat" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="height" label="Tinggi" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="bottom_deck_length" label="Panjang Bak Bawah" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="bottom_deck_width" label="Lebar Bak Bawah" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="top_deck_length" label="Panjang Bak Atas" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="top_deck_width" label="Lebar Bak Atas" disabled={disabled} />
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
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="gps_imei" label="GPS IMEI" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="gps_phone_number" label="GPS Phone" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <DateField name="gps_sub_start" label="GPS START" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <DateField name="gps_sub_end" label="GPS END" disabled={disabled} />
        </Grid>
        {/* <Grid xs={12} md={6} lg={4} item>
          <TextField name="long" label="Long" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextField name="lat" label="Lat" disabled={disabled} />
        </Grid> */}
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
