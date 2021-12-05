import { Grid } from '@mui/material'
import { Fragment } from 'react'
import TextField from '@components/TextField'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
import TmsActiveField from './TmsActiveField'

function OptionalFields(props) {
  const { disabled } = props

  return (
    <Fragment>
      <TmsActiveField />
      <Grid item xs={12} sx={{ m: -4 }}>
        <Grid container rowSpacing={4} columnSpacing={4} p={4}>
          <Grid xs={12} md={6} lg={3} item>
            <TextFieldAlphaNumeric name="username_tms" label="Nama Akun TMS" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={3} item>
            <TextField name="email_tms" label="Email Akun TMS" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={3} item>
            <TextField name="password_tms" label="Password TMS" disabled={disabled} />
          </Grid>
        </Grid>
      </Grid>
    </Fragment>
  )
}

export default OptionalFields
