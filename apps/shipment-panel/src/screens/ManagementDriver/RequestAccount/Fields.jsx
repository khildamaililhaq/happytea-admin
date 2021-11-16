import { Divider, Grid, IconButton, InputAdornment, Stack } from '@mui/material'
import { memo, Fragment, useState } from 'react'
import TextField from '@components/TextField'
import AutocompleteField from '@components/AutocompleteField'
import { subdistrict as subdistrictApi } from '@api/'
import DateField from '@components/DateField'
import { Visibility } from '@mui/icons-material'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  const [togglePassword, setTogglePassword] = useState(false)

  return (
    <Fragment>
      <Stack direction="row">
        <Stack flex={1}>
          <Grid rowSpacing={4} columnSpacing={4} p={4} container>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="name" label="Nama" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="identity_number" label="Nomor Identitas" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="address" label="Alamat" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <DateField name="join_date" label="Tanggal Gabung" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <AutocompleteField
                name="subdistrict_id"
                label="Kelurahan"
                disabled={disabled}
                api={subdistrictApi.index}
                searchKey="name"
                getOptionLabel={(option) => option.keyword}
              />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <DateField name="birth_date" label="Tanggal Lahir" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="birth_place" label="Tempat Lahir" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="bank_account_name" label="Nama Bank" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="bank_account_number" label="Nomor Rekening" />
            </Grid>
          </Grid>
          <Divider />
          <Grid rowSpacing={4} columnSpacing={4} p={4} container>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="user.name" label="Nama" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="user.email" label="Email" type="email" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="user.phone_number" label="No. Telepon" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="user.imei" label="Imei" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField
                name="user.password"
                label="Password"
                type={togglePassword ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment>
                      <IconButton onClick={() => setTogglePassword(!togglePassword)}>
                        <Visibility />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>
        </Stack>
      </Stack>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
