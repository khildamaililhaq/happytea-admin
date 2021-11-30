/* eslint-disable no-unused-vars */
import { Grid } from '@mui/material'
import { memo, Fragment } from 'react'
import FieldEnum from '@components/FieldEnum'
import config from './config'
import PtdAllowancesTable from './PtdAllowancesTable'
import PtpAllowancesTable from './PtpAllowanceTable'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={12} lg={12} item>
          <FieldEnum
            name="truck_category"
            type="truck_categories"
            label="Kategori Truk"
            disabled={disabled}
            fieldOptions={{
              required: 'tidak boleh kosong',
            }}
          />
        </Grid>
        <Grid xs={12} md={6} lg={6} item>
          <PtdAllowancesTable />
        </Grid>
        <Grid xs={12} md={6} lg={6} item>
          <PtpAllowancesTable />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
