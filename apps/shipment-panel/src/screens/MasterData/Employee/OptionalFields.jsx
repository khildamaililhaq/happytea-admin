/* eslint-disable no-unused-vars */
import { Grid, Collapse } from '@mui/material'
import { Fragment } from 'react'
import TextField from '@components/TextField'
import { useWatch, useFormContext } from 'react-hook-form'

import RoleField from './RoleField'
import MirrorField from './MirrorField'
import HiddenField from './HiddenField'
import HasUserField from './HasUserField'

const useIsOpen = () => {
  const { control } = useFormContext()
  const value = useWatch({ control, name: 'has_user', defaultValue: false })
  return value
}

function OptionalFields(props) {
  const { disabled } = props

  return (
    <Fragment>
      <HasUserField />
      <Grid item xs={12} component={Collapse} in={useIsOpen()} sx={{ m: -4 }}>
        <Grid container rowSpacing={4} columnSpacing={4} p={4}>
          <HiddenField name="user.id" />
          <MirrorField name="user.name" mirror="name" />
          <MirrorField name="user.email" mirror="email" />
          <MirrorField name="user.phone_number" mirror="phone_number" />
          <Grid xs={12} md={6} lg={3} item>
            <TextField name="user.password" label="Password" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={3} item>
            <RoleField disabled={disabled} />
          </Grid>
        </Grid>
      </Grid>
    </Fragment>
  )
}

export default OptionalFields
