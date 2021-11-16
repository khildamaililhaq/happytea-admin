import { Grid, Stack } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import AutocompleteField from '@components/AutocompleteField'
import AutocompleteFoField from '@components/AutocompleteFoField'
import { fieldOfficer as fieldOfficerApi, subdistrict as subdistrictApi } from '@api/'
// import LadingField from './LadingField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Stack direction="row">
        <Stack flex={1}>
          <Grid rowSpacing={4} columnSpacing={4} p={4} container>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="name" label="Nama" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="code" label="Kode" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="alias" label="Alias" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <TextField name="address" label="Alamat" disabled={disabled} />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <AutocompleteField
                name="subdistrict_id"
                label="Kelurahan"
                disabled={disabled}
                api={subdistrictApi.index}
                searchKey="name"
                getOptionLabel={(option) => option.keyword}
              />
            </Grid>
            <Grid xs={12} md={6} lg={6} item>
              <AutocompleteFoField
                name="user_id"
                label="Nama Petugas Lapangan"
                disabled={disabled}
                api={fieldOfficerApi.index}
                searchKey="name"
                getOptionLabel={(option) => option.name}
              />
            </Grid>
            {/* <Grid xs={12} item>
              <LadingField />
            </Grid> */}
          </Grid>
        </Stack>
      </Stack>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
