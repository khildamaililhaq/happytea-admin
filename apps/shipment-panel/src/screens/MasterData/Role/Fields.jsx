import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import config from './config'
import PermissionFields from './PermissionFields'

function Fields(props) {
  const { disabled = false, isCreate } = props
  return (
    <Fragment>
      <input type="hidden" name="id" />
      <Grid rowSpacing={4} columnSpacing={4} p={2} container>
        <Grid xs={12} md={6} lg={4} item>
          <Stack direction="column" spacing={2}>
            <Stack sx={{ mb: 1 }}>
              <Typography sx={{ fontWeight: 700, fontSize: 18 }}>Data Role</Typography>
            </Stack>
            <Stack>
              <TextField name="name" label="Nama" disabled={disabled} />
            </Stack>
          </Stack>
        </Grid>
        <Grid xs={12} md={6} lg={8} item>
          {isCreate && <PermissionFields />}
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
