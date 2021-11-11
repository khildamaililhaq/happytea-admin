/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
import { Grid, Stack } from '@mui/material'
import { memo } from 'react'
import TextField from '@components/TextField'
import AutocompleteField from '@components/AutocompleteField'
import {
  fieldOfficer as fieldOfficerApi,
  subdistrict as subdistrictApi,
  customer as customerApi,
} from '@api/'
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
            <TextField name="name" label="Nama Tujuan" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={6} item>
            <TextField name="code" label="Kode" disabled={disabled} />
          </Grid>
          <Grid xs={12} md={6} lg={6} item>
            <TextField name="address" label="Alamat" disabled={disabled} />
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
            <AutocompleteField
              name="user_id"
              label="Petugas Lapangan"
              disabled={disabled}
              api={fieldOfficerApi.index}
              searchKey="name"
              getOptionLabel={(option) => option.name}
            />
          </Grid>
        </Grid>
      </Stack>
    </Stack>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
