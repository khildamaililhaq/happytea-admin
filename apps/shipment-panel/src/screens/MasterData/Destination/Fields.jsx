import { Grid, Stack } from '@mui/material'
import { memo } from 'react'
import TextFieldAlphaNumeric from '@components/TextFieldAlphaNumeric'
import TextFieldDestinationCode from '@components/TextFieldDestinationCode'
import TextFieldAddress from '@components/TextFieldAddress'
import AutocompleteField from '@components/AutocompleteField'
import AutocompleteFieldOfficer from '@components/AutocompleteFieldOfficer'
import { subdistrict as subdistrictApi, customer as customerApi } from '@api/'
import config from './config'

const sx = {
  container: {
    padding: '24px',
  },
}

function Fields(props) {
  const { disabled = false } = props
  return (
    <Stack direction="row" sx={sx.container}>
      <Stack flex={1}>
        <Grid rowSpacing={1} columnSpacing={3} container>
          <Grid xs={12} md={6} lg={6} item>
            <TextFieldAlphaNumeric name="name" label="Nama Tujuan" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={6} item>
            <TextFieldDestinationCode name="code" label="Kode" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={6} item>
            <TextFieldAddress name="address" label="Alamat" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={6} item>
            <AutocompleteField
              name="subdistrict_id"
              label="Keluarahan"
              disabled={disabled}
              api={subdistrictApi.index}
              searchKey="name"
              getOptionLabel={(option) => option.keyword}
            />
          </Grid>
          <Grid xs={12} md={6} lg={6} item>
            <AutocompleteField
              name="customer_id"
              label="Nama Customer"
              disabled={disabled}
              api={customerApi.index}
              searchKey="name"
              getOptionLabel={(option) => option.name}
            />
          </Grid>
          <Grid xs={12} md={6} lg={6} item>
            <AutocompleteFieldOfficer disabled={disabled} />
          </Grid>
        </Grid>
      </Stack>
    </Stack>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
