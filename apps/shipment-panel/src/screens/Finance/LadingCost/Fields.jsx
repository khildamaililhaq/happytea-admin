/* eslint-disable no-unused-vars */
import AutocompleteField from '@components/AutocompleteField2'
import { Grid, Stack, Typography } from '@mui/material'
import { memo, Fragment } from 'react'
import { lading as ladingApi } from '@api'
import config from './config'
import LadingRoutesCostsTable from './LadingRoutesCostsTable'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={4} lg={4} item>
          <Stack>
            <Typography variant="h6" fontWeight="bold" marginBottom="24px">
              Data Muatan
            </Typography>
            <AutocompleteField
              name="lading"
              label="Lading"
              disabled={disabled}
              api={ladingApi.index}
              searchKey="name"
              rules={{ required: 'tidak boleh kosong' }}
              getOptionLabel={(option) => option.name}
            />
          </Stack>
        </Grid>
        <Grid xs={12} md={8} lg={8} item>
          <LadingRoutesCostsTable />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
