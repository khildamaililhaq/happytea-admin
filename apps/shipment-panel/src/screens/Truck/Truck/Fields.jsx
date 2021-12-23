import { Grid, Divider, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import DateField from '@components/DateField'
import DestinationField from '@components/DestinationField'
import DriverField from '@components/DriverField'
import YearField from '@components/YearField'
import WithUnitField from '@components/WithUnitField'
import TextFieldAlpha from '@components/TextFieldAlpha'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
import TextFieldImei from '@components/TextFieldImei'
import TextFieldGPS from '@components/TextFieldGPS'
import SwitchField from '@components/SwitchField'
import TruckCategoriesField from './TruckCategoriesField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlphaNumeric name="id_truck" label="ID Truck" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <DestinationField />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlpha name="name" label="Merk Truk" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlphaNumeric name="srut" label="SRUT" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlphaNumeric name="code" label="Kode" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TruckCategoriesField />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlphaNumeric name="vin" label="Nomor Polisi" disabled={disabled} />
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
          <TextFieldAlphaNumeric name="engine_number" label="Nomor Mesin" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlphaNumeric name="frame_number" label="Nomor Rangka" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldAlphaNumeric
            name="registration_location"
            label="Regional SAMSAT"
            disabled={disabled}
          />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <DriverField />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField name="capacity" label="Kapasitas Muat" unit="Unit" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField name="height" label="Tinggi" unit="cm" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField
            name="bottom_deck_length"
            label="Panjang Bak Bawah"
            unit="cm"
            disabled={disabled}
          />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField
            name="bottom_deck_width"
            label="Lebar Bak Bawah"
            unit="cm"
            disabled={disabled}
          />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField
            name="top_deck_length"
            label="Panjang Bak Atas"
            unit="cm"
            disabled={disabled}
          />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <WithUnitField
            name="top_deck_width"
            label="Lebar Bak Atas"
            unit="cm"
            disabled={disabled}
          />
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
          <TextFieldImei name="gps_imei" label="GPS IMEI" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <TextFieldGPS name="gps_phone_number" label="GPS Phone" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <DateField name="gps_sub_start" label="GPS START" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={4} item>
          <DateField name="gps_sub_end" label="GPS END" disabled={disabled} />
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <Grid xs={12} md={6} lg={4} item>
          <SwitchField name="is_active" label="Aktif" />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
