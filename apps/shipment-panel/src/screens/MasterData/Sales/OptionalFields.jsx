/* eslint-disable no-unused-vars */
import { Grid, Collapse } from '@mui/material'
import { Fragment } from 'react'
import TextField from '@components/TextField'
import { useWatch, useFormContext } from 'react-hook-form'

import FieldEnum from '@components/FieldEnum'
import HasUserField from './HasUserField'
import RoleField from './RoleField'

const useIsOpen = () => {
  const { control } = useFormContext()
  const value = useWatch({ control, name: 'role_id', defaultValue: false })
  return value !== null
}

function OptionalFields(props) {
  const { disabled } = props

  return (
    <Fragment>
      <HasUserField />
      <Grid item xs={12} component={Collapse} in={useIsOpen()} sx={{ m: -4 }}>
        <Grid container rowSpacing={4} columnSpacing={4} p={4}>
          <Grid xs={12} md={6} lg={3} item>
            <TextField name="password" label="Password" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={3} item>
            <RoleField
              disabled={disabled} 
            />
          </Grid>
        </Grid>
      </Grid>
    </Fragment>
  )
}

export default OptionalFields
