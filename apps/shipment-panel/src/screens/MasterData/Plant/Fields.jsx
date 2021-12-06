import { Grid, Stack } from '@mui/material'
import { memo, Fragment } from 'react'
import AutocompleteField from '@components/AutocompleteField2'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
import TextFieldPlantCode from '@components/TextFieldPlantCode'
import TextFieldAddress from '@components/TextFieldAddress'

import { subdistrict as subdistrictApi, employee as employeeApi } from '@api/'
import LadingField from './LadingField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Stack direction="row">
        <Stack flex={1}>
          <Grid rowSpacing={4} columnSpacing={4} p={4} container>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldAlphaNumeric name="name" label="Nama" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldPlantCode name="code" label="Kode" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldAlphaNumeric name="alias" label="Alias" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextFieldAddress name="address" label="Alamat" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <AutocompleteField
                name="subdistrict"
                label="Kelurahan"
                disabled={disabled}
                api={subdistrictApi.index}
                searchKey="name"
                getOptionLabel={(option) => option.keyword}
              />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <AutocompleteField
                name="employee"
                label="Petugas Lapangan"
                disabled={disabled}
                api={employeeApi.index}
                searchKey="name"
                getOptionLabel={(option) => option.name}
              />
            </Grid>
            <Grid xs={12} item>
              <LadingField />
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
