import { Grid, Divider, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import TextFieldAlpha from '@components/TextFieldAlpha'
// import TextFieldBankAccount from '@components/TextFieldBankAccount'
import TextFieldAddress from '@components/TextFieldAddress'
// import TextFieldKTP from '@components/TextFieldKTP'
import TextFieldPhone from '@components/TextFieldPhone'
import DateField from '@components/DateField'
import SelectField from '@components/SelectField'
import { enums } from '@api'
import { useFormContext } from 'react-hook-form'
import LadingRoutesCostsTable from './LadingRoutesCostsTable'
// import TextFieldMoney from '@components/TextFieldMoney'
// import OptionalFields from './OptionalFields'
import config from './config'

function Fields(props) {
  const { watch } = useFormContext()
  const referral_code = watch('referral_code') || ''
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlpha name="name" label="Nama" disabled={disabled} />
        </Grid>
        {/* <Grid xs={12} md={6} lg={3} item>
          <TextFieldKTP name="identity_number" label="KTP" disabled={disabled} />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <FieldSubDistrict name="subdistrict_id" label="Alamat" disabled={disabled} />
        </Grid> */}
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldAddress name="address" label="Alamat Lengkap" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="email" label="Email" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextFieldPhone name="phone_number" label="No. Handphone" disabled={disabled} />
        </Grid>
        {/* <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlpha name="birthplace" label="Tempat lahir" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <DateField name="date_of_birth" label="Tanggal Lahir" />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <GenderField />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <ReligionField />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <MaritalStatusField />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <VaccineStatusField />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <TextFieldMoney name="salary" label="Gaji" disabled={disabled} />
        </Grid> */}
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        {/* <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlphaNumeric name="nip" label="NIP" disabled={disabled} />
        </Grid> */}
        <Grid xs={12} md={6} lg={3} item>
          <DateField name="date_of_join" label="Tanggal Gabung" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <SelectField
            name="customer_category"
            label="Kategori Customer"
            api={enums?.customer_category}
          />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <Typography>Kode Referral : {referral_code}</Typography>
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        {/* <Grid xs={12} md={6} lg={3} item>
          <TextFieldAlpha name="bank_name" label="Bank" disabled={disabled} />
        </Grid> */}
        {/* <Grid xs={12} md={6} lg={3} item>
          <TextFieldBankAccount name="bank_number" label="No. Rekening" disabled={disabled} />
        </Grid> */}
        {/* <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <OptionalFields /> */}
              <Grid xs={12} md={12} lg={12} item>
          <LadingRoutesCostsTable />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
