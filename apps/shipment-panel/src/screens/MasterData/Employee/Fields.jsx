import { Grid, Divider } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import FieldSubDistrict from '@components/FieldSubDistrict'
import DateField from '@components/DateField'
import config from './config'
import RoleField from './RoleField'
// import PositionField from './PositionField'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="user.name" label="Nama" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="user.email" label="Email" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="user.phone_number" label="HP" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="user.password" label="Password" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <RoleField disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="nip" label="NIP" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <DateField name="join_date" label="Tanggal Gabung" />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="profile" label="Nama" disabled={disabled} />
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="name" label="Nama" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="identity_number" label="KTP" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <FieldSubDistrict name="subdistrict_id" label="Alamat" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="address" label="Alamat Lengkap" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="birth_place" label="Tempat lahir" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <DateField name="birth_date" label="Tanggal Lahir" />
        </Grid>
        <Grid
          component={Divider}
          item
          flexItem
          xs={12}
          sx={{ '&.MuiGrid-item': { ml: 2, p: 2 } }}
        />
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="bank_account_name" label="Bank" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="bank_account_number" label="No. Rekening" disabled={disabled} />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
