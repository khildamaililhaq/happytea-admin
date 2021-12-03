import { Grid, Divider } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import TextFieldAlpha from '@components/TextFieldAlpha'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
import TextFieldBankAccount from '@components/TextFieldBankAccount'
import TextFieldAddress from '@components/TextFieldAddress'
import TextFieldKTP from '@components/TextFieldKTP'
import TextFieldPhone from '@components/TextFieldPhone'
import FieldSubDistrict from '@components/FieldSubDistrict'
import DateField from '@components/DateField'
import PositionField from '@components/PositionField'
import GenderField from '@components/GenderField'
import ReligionField from '@components/ReligionField'
import MaritalStatusField from '@components/MaritalStatusField'
import VaccineStatusField from '@components/VaccineStatusField'
import OptionalFields from './OptionalFields'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlpha name="name" label="Nama" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldKTP name="identity_number" label="KTP" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <FieldSubDistrict name="subdistrict_id" label="Alamat" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAddress name="address" label="Alamat Lengkap" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlpha name="birth_place" label="Tempat lahir" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <DateField name="birth_date" label="Tanggal Lahir" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <GenderField />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <ReligionField />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <MaritalStatusField />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <VaccineStatusField />
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="email" label="Email" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldPhone name="phone_number" label="No. Handphone" disabled={disabled} />
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlphaNumeric name="nip" label="NIP" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <DateField name="join_date" label="Tanggal Gabung" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <PositionField />
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlpha name="bank_account_name" label="Bank" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldBankAccount
            name="bank_account_number"
            label="No. Rekening"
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
        <OptionalFields />
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
