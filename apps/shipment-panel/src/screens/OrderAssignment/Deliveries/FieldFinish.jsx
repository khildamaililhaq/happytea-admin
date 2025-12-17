import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
// import RailsSelectInput from '@components/RailsSelectInput'
import LadingRoutesCostTable from './LadingRoutesCostsTable'
import config from './config'

function Fields() {
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={12} lg={12} item>
          <Stack>
            <LadingRoutesCostTable />
          </Stack>
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
