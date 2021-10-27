import { Grid } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <input type="hidden" name="id" />
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="name" label="Nama" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="guard_name" label="Guard" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="group" label="Kelompok" disabled={disabled} />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
