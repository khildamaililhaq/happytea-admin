/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { Divider, Grid, Stack } from '@mui/material'
import { memo, Fragment, useEffect } from 'react'
import TextField from '@components/TextField'
import AutocompleteField from '@components/AutocompleteField'
import { subdistrict as subdistrictApi } from '@api/'
import DateField from '@components/DateField'
import { useFormContext } from 'react-hook-form'
import ReligionField from '@components/ReligionField'
import MaritalStatusField from '@components/MaritalStatusField'
import VaccineStatusField from '@components/VaccineStatusField'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
import TextFieldAlpha from '@components/TextFieldAlpha'
import TextFieldPhone from '@components/TextFieldPhone'
import TextFieldImei from '@components/TextFieldImei'
import TextFieldKTP from '@components/TextFieldKTP'
import TextFieldAddress from '@components/TextFieldAddress'
import TextFieldBankAccount from '@components/TextFieldBankAccount'
import config from './config'
import TmsFields from './TmsFields'

function Fields(props) {
  const { disabled = false } = props
  const { watch, setValue } = useFormContext()

  useEffect(() => {
    if (watch('user.name')) {
      setValue('name', watch('user.name'))
    }
  }, [watch('user.name')])
  return (
    <Fragment>
      <Stack direction="row">
        <Stack flex={1}>
          <Grid rowSpacing={4} columnSpacing={4} p={4} container>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldKTP name="identity_number" label="Nomor Identitas" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldAddress name="address" label="Alamat" disabled={disabled} />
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
              <TextFieldAlpha name="birth_place" label="Tempat Lahir" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldAlphaNumeric name="bank_account_name" label="Nama Bank" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldBankAccount name="bank_account_number" label="Nomor Rekening" />
            </Grid>
          </Grid>
          <Grid xs={12} md={6} lg={6} item>
            <TextField
              name="name"
              label="Nama"
              disabled={disabled}
              style={{ visibility: 'hidden' }}
            />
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
              <TextFieldPhone name="user.phone_number" label="No. Telepon" />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldImei name="user.imei" label="Imei" />
            </Grid>
            <Grid xs={12} md={6} item>
              <ReligionField />
            </Grid>
            <Grid xs={12} md={6} item>
              <MaritalStatusField />
            </Grid>
            <Grid xs={12} md={6} item>
              <VaccineStatusField />
            </Grid>
            <Grid component={Divider} item xs={12} />
            <TmsFields />
          </Grid>
        </Stack>
      </Stack>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
