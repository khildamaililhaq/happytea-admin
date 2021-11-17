import { Grid } from '@mui/material'
import { memo, Fragment } from 'react'
import TextField from '@components/TextField'
import SwitchField from '@components/SwitchField'
import LadingCategoriesField from './LadingCategoriesField'
import config from './config'

function Fields(props) {
  const { disabled = false } = props
  return (
    <Fragment>
      <Grid rowSpacing={4} columnSpacing={4} p={4} container>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="name" label="Nama" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="code" label="Kode" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <LadingCategoriesField name="category" label="Kategori" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="length" label="Panjang" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="width" label="Lebar" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <TextField name="height" label="Tinggi" disabled={disabled} />
        </Grid>
        <Grid xs={12} md={6} lg={3} item>
          <SwitchField name="is_active" label="Aktif" disabled={disabled} />
        </Grid>
      </Grid>
    </Fragment>
  )
}

const MemoizedFields = memo(Fields)

MemoizedFields.displayName = `${config.name}_FIELDS`

export default MemoizedFields
